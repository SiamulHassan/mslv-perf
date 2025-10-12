import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Coupon, Order, Product } from '../../models/index.js';
import ProductVariation from '../../models/product/productVariation.js';

//   Order,
//   Coupon,
const getOrderTotal = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    let subTotal = 0;
    let vat = 0;
    let cartItems: any[] = [];
    let discount = 0;
    let couponCodeId: string | undefined;
    let totalItems = 0;

    // coupon id is the coupon code string
    const { couponId, shipping = 0, items = [] } = req.body;
    const user = (req as any).user || null; // ✅ null means guest

    // ---------------------------
    // ✅ Handle Coupon (Guest vs User)
    // ---------------------------
    let couponData: any = null;
    if (couponId) {
      couponData = await Coupon.findOne({
        where: {
          code: couponId,
          isActive: true,
          validTill: { [Op.gte]: new Date() },
        },
      });

      if (!couponData) {
        return res.status(400).json({
          message: `Coupon ${couponId} is invalid or expired`,
        });
      }

      if (user) {
        // coupon usage count
        const orders = await Order.count({
          where: {
            userId: user.id,
            couponCode: couponData.code,
          },
        });

        if (orders >= couponData.maxUse) {
          return res.status(400).json({
            message: `Coupon ${couponId} has been used maximum number of times by this user`,
          });
        }

        const totalCouponUse = await Order.count({
          where: { couponCode: couponData.code },
        });

        if (totalCouponUse >= couponData.maxUse) {
          return res.status(400).json({
            message: `Coupon ${couponId} has been used maximum number of times overall`,
          });
        }

        couponCodeId = couponData.id;
      } else {
        // Guest user: only global limit applies
        const totalCouponUse = await Order.count({
          where: { couponCode: couponData.code },
        });

        if (totalCouponUse >= couponData.maxUse) {
          return res.status(400).json({
            message: `Coupon ${couponData?.code} has been used maximum number of times overall`,
          });
        }

        couponCodeId = couponData.id;
      }
    }

    // ---------------------------
    // ✅ Validate Cart Items (Products + Variations)
    // ---------------------------
    for (const item of items) {
      const product = await Product.findByPk(item.id);

      if (!product) {
        return res
          .status(400)
          .json({ message: `Product ${item.id} not found` });
      }

      let matchedPrice: number | null = null;

      // 1. Check product itself
      if (Number(item.price) === Number(product.sellPrice)) {
        matchedPrice = product.sellPrice;
      } else {
        // 2. Check product variations if mismatch
        console.log('variation block');
        // const variation = await ProductVariation.findOne({
        //   where: {
        //     productId: product.id,
        //     size: item.size || null,
        //     color: item.color || null,
        //   },
        // });

        // if (variation && Number(item.price) === Number(variation.sellPrice)) {
        //   matchedPrice = variation.sellPrice;
        // }
      }

      if (matchedPrice === null) {
        return res.status(400).json({
          message: `Price mismatch for product ${item.id}`,
        });
      }

      // ✅ Calculate totals
      subTotal += matchedPrice * item.qty;

      const itemVat =
        (matchedPrice * item.qty * ((product as any).vat || 0)) / 100;
      vat += itemVat;

      totalItems += item.qty;

      const unitProfit = matchedPrice - ((product as any).cost || 0);
      const profit = unitProfit * item.qty;

      cartItems.push({
        id: product.id,
        name: product.name,
        images: product.images,
        size: item.size || null,
        color: item.color || null,
        qty: item.qty,
        unitPrice: matchedPrice,
        totalPrice: matchedPrice * item.qty,
        vat: itemVat,
        // unitVat: itemVat / item.qty,
        // unitProfit,
        // profit,
      });
    }

    // ---------------------------
    // ✅ Apply Coupon Discount
    // ---------------------------
    if (couponData) {
      if (couponData.isFlat) {
        discount = couponData.maxAmount;
      } else {
        const calculatedDiscount = (subTotal * couponData.percentage) / 100;
        discount = Math.min(calculatedDiscount, couponData.maxAmount);
      }
    }

    // ---------------------------
    // ✅ Final Totals
    // ---------------------------
    const extraDiscount = req?.body?.discount || 0;
    const totalDiscount = discount + extraDiscount;
    const total = subTotal + vat - totalDiscount + shipping;

    return res.json({
      success: true,
      userType: user ? 'registered' : 'guest', // ✅ Added guest/user indicator
      subTotal,
      total,
      vat,
      discount: totalDiscount,
      coupon: couponData ? couponData.code : null,
      couponCodeId: couponData ? couponData.id : null,
      shipping,
      totalItems,
      items: cartItems,
    });
  } catch (e: any) {
    console.error(e.message);
    return res.status(500).json({ message: e.message });
  }
};

export default getOrderTotal;
