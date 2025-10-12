import { Transaction } from 'sequelize';
import * as stockService from './stockService.js';
import Order, { OrderStatus } from '../../models/order/order.js';
import sequelize from '../../config/database.js';

export const updateOrderStatus = async (
  orderId: string,
  newStatus: OrderStatus,
  transaction?: Transaction
) => {
  const t = transaction || (await sequelize.transaction());

  try {
    const order = await Order.findByPk(orderId, { transaction: t });
    if (!order) throw new Error('Order not found');

    const oldStatus = order.status;

    switch (newStatus) {
      case 'shipped':
      case 'delivered':
        if (
          order.isPaid &&
          oldStatus !== 'shipped' &&
          oldStatus !== 'delivered'
        ) {
          await stockService.reduceStock(orderId, t);
        }
        if (newStatus === 'delivered') {
          order.isDelivered = true;
        }
        break;

      case 'canceled':
        if (
          (oldStatus === 'shipped' || oldStatus === 'delivered') &&
          order.isPaid
        ) {
          await stockService.restoreStock(orderId, 'cancelled', t);
        }
        order.isCancelled = true;
        break;

      case 'returned':
        if (order.isPaid) {
          await stockService.restoreStock(orderId, 'returned', t);
        }
        break;
    }

    order.status = newStatus;
    await order.save({ transaction: t });

    if (!transaction) await t.commit();

    console.log(
      `✅ Order ${orderId} status updated: ${oldStatus} → ${newStatus}`
    );
    return order;
  } catch (error) {
    if (!transaction) await t.rollback();
    throw error;
  }
};

export const markOrderAsPaid = async (
  orderId: string,
  paidAmount: number,
  reduceStockNow = false
) => {
  const transaction = await sequelize.transaction();

  try {
    const order = await Order.findByPk(orderId, { transaction });
    if (!order) throw new Error('Order not found');

    order.isPaid = true;
    order.paidAmount = paidAmount;
    order.dueAmount = Math.max(0, order.total - paidAmount);

    await order.save({ transaction });

    if (
      reduceStockNow &&
      (order.status === 'order-placed' || order.status === 'pending')
    ) {
      await stockService.reduceStock(orderId, transaction);
    }

    await transaction.commit();
    console.log(`✅ Order ${orderId} marked as paid. Amount: $${paidAmount}`);
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};
