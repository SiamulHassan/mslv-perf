import { Transaction } from 'sequelize';
import { Product, Order, OrderItem } from '../../models/index.js';

export const checkStockAvailability = async (
  items: { id: string; qty: number }[]
) => {
  const stockIssues = [];

  for (const item of items) {
    const product = await Product.findByPk(item.id);
    if (!product) {
      stockIssues.push(`Product ${item.id} not found`);
      continue;
    }

    if (!product.allowStock) {
      console.log(
        `Stock check skipped for ${product.name} - allowStock is disabled`
      );
      continue;
    }

    if ((product.producStock ?? 0) < item.qty) {
      stockIssues.push(
        `${product.name}: Required ${item.qty}, Available ${product.producStock ?? 0}`
      );
    }
  }

  return {
    available: stockIssues.length === 0,
    issues: stockIssues,
  };
};

export const reduceStock = async (
  orderId: string,
  transaction?: Transaction
) => {
  // ✅ Using your exact association: Order.hasMany(OrderItem, { as: 'items' })
  const order = await Order.findByPk(orderId, {
    include: [{ model: OrderItem, as: 'items' }], // ✅ Your association name
    transaction,
  });

  if (!order) throw new Error('Order not found');
  if (!order.isPaid) throw new Error('Order is not paid yet');

  // ✅ Access items using your association name
  const orderItems = order.items || [];

  for (const item of orderItems) {
    const product = await Product.findByPk(item.productId, { transaction });
    if (!product) continue;

    if (product.allowStock) {
      if ((product.producStock ?? 0) < item.qty) {
        throw new Error(
          `Insufficient stock for ${product.name}. Available: ${product.producStock}, Required: ${item.qty}`
        );
      }

      product.producStock -= item.qty;
      await product.save({ transaction });

      console.log(
        `✅ Stock reduced for ${product.name}: ${item.qty} units. Remaining: ${product.producStock}`
      );
    } else {
      console.log(
        `⏭️ Skipped stock reduction for ${product.name} - digital/service product`
      );
    }
  }
};

export const restoreStock = async (
  orderId: string,
  reason: 'cancelled' | 'returned',
  transaction?: Transaction
) => {
  // ✅ Using your exact association
  const order = await Order.findByPk(orderId, {
    include: [{ model: OrderItem, as: 'items' }],
    transaction,
  });

  if (!order) throw new Error('Order not found');

  const orderItems = order.items || [];

  for (const item of orderItems) {
    const product = await Product.findByPk(item.productId, { transaction });
    if (!product) continue;

    if (product.allowStock) {
      product.producStock += item.qty;
      await product.save({ transaction });

      console.log(
        `✅ Stock restored for ${product.name}: ${item.qty} units (${reason}). New stock: ${product.producStock}`
      );
    }
  }
};
