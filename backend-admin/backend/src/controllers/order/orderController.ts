import { Request, Response } from 'express';
import sequelize from '../../config/database.js';
import { Order, OrderItem, Product } from '../../models/index.js';
import createDocument from '../../services/order/createDocument.js';
import getDocument from '../../services/order/getDocument.js';
import getById from '../../services/order/getById.js';
import * as stockService from '../../services/order/stockService.js';
import * as orderStatusService from '../../services/order/orderStatusService.js';
// export const createOrder = async (req: Request, res: Response) => {
//   try {
//     // ✅ Create order
//     const order = await createDocument(req.body);
//     return res
//       .status(201)
//       .json({ success: true, message: 'Order created successfully', order });
//   } catch (err: any) {
//     console.error(err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };

export const createOrderWithStockCheck = async (
  req: Request,
  res: Response
) => {
  const transaction = await sequelize.transaction();

  try {
    const { items, ...orderData } = req.body;

    // 1. Check stock availability first
    const stockCheck = await stockService.checkStockAvailability(items);
    if (!stockCheck.available) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock',
        details: stockCheck.issues,
      });
    }

    // 2. Create order using YOUR existing Order model
    const order = await Order.create(orderData, {
      transaction,
      validate: false,
    });

    // 3. Create order items using YOUR existing OrderItem model
    for (const item of items) {
      const product = await Product.findByPk(item.id, { transaction });

      if (!product) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          error: `Product with ID ${item.id} not found`,
        });
      }

      await OrderItem.create(
        {
          orderId: order.id,
          productId: item.id,
          name: product.name,
          image: item.image || product.images?.[0],
          qty: item.qty,
          price: item.price,
          totalPrice: item.price * item.qty,
          vat: item.vat || 0,
        },
        { transaction }
      );
    }

    await transaction.commit();

    res.json({
      success: true,
      data: order,
      message: 'Order created successfully',
    });
  } catch (error: any) {
    await transaction.rollback();
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const confirmPayment = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const { paidAmount, reduceStockNow = false } = req.body;

    const order = await orderStatusService.markOrderAsPaid(
      orderId,
      paidAmount,
      reduceStockNow
    );

    res.json({
      success: true,
      data: order,
      message: 'Payment confirmed successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// ✅ Get orders
export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await getDocument(req);
    return res.json({ success: true, orders });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get order
export const getOrderById = async (req: Request, res: Response) => {
  try {
    const order = await getById(req.params.id);
    if (!order)
      return res
        .status(404)
        .json({ success: false, message: 'Order not found' });

    return res.json({ success: true, order });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
// ✅ Update order
export const updateOrderById = async (req: Request, res: Response) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;

    // Find existing order
    const order = await Order.findByPk(id, { transaction });
    if (!order) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Handle status updates with business logic
    if (req.body.status) {
      await orderStatusService.updateOrderStatus(
        id,
        req.body.status,
        transaction
      );
      delete req.body.status; // prevent double overwrite below
    }

    // Update other fields dynamically (except status handled above)
    if (Object.keys(req.body).length > 0) {
      await order.update(req.body, {
        fields: Object.keys(req.body),
        transaction,
      });
    }

    await transaction.commit();

    return res.json({
      success: true,
      message: 'Order updated successfully',
      order,
    });
  } catch (err: any) {
    await transaction.rollback();
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const trackOrder = async (req: Request, res: Response) => {
  try {
    const { phone, trackingNumber } = req.body;

    if (!phone || !trackingNumber) {
      return res
        .status(400)
        .json({ error: 'Phone and tracking number are required' });
    }

    const order = await Order.findOne({
      where: { trackingNumber },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // phone check (address.phone is inside JSONB)
    const orderPhone = (order.address as any)?.phone;

    if (orderPhone !== phone) {
      return res
        .status(400)
        .json({ error: 'Invalid phone number for this tracking number' });
    }

    return res.json({
      trackingNumber: order.trackingNumber,
      status: order.status,
      isDelivered: order.isDelivered,
      isCancelled: order.isCancelled,
      orderDate: order.orderDate,
      courier: order.courier,
    });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ error: 'Server error' });
  }
};
