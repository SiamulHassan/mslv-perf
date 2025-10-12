import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Coupon, Order, Product } from '../../models/index.js';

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
      const product: any = await Product.findByPk(item.id);

      if (!product) {
        return res
          .status(400)
          .json({ message: `Product ${item.id} not found` });
      }

      let matchedPrice: number;

      if (Number(item.regularPrice) === Number(product.regularPrice)) {
        matchedPrice = Number(product.regularPrice);
      } else {
        matchedPrice = Number(product.regularPrice);
        // Variation check (if needed later)
        console.log('variation block');
      }

      if (!matchedPrice) {
        return res.status(400).json({
          message: `Price mismatch for product ${item.id}`,
        });
      }

      subTotal += matchedPrice * item.qty;

      const itemVat = (matchedPrice * item.qty * (product.vat || 0)) / 100;
      vat += itemVat;

      totalItems += item.qty;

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
        categoryId: product.categoryId || null, // ✅ keep category info for coupon
      });
    }

    // ---------------------------
    // ✅ Apply Coupon Discount
    // ---------------------------
    if (couponData) {
      // check minimum order value
      if (subTotal < couponData.minOrderValue) {
        return res.status(400).json({
          message: `Coupon requires minimum order value of ${couponData.minOrderValue}`,
        });
      }

      // eligible subtotal depends on category
      let eligibleSubTotal = subTotal;
      if (couponData.categoryId) {
        eligibleSubTotal = cartItems
          .filter(
            (item) => String(item.categoryId) === String(couponData.categoryId)
          )
          .reduce((sum, item) => sum + item.totalPrice, 0);
      }
      console.log(couponData.discountType);
      if (eligibleSubTotal > 0) {
        if (couponData.discountType === 'fixed') {
          discount = Number(couponData.discountValue);
          // console.log('fixed discount:::::::::::', discount);
        } else if (couponData.discountType === 'percentage') {
          const calcDiscount =
            (eligibleSubTotal * Number(couponData.discountValue)) / 100;
          discount = Math.ceil(calcDiscount);
          // console.log('percentage discount:::::::::::', discount);
        }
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
      userType: user ? 'registered' : 'guest',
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
