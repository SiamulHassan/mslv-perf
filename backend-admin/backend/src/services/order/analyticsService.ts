import { Op } from 'sequelize';
import { Order, OrderItem, Product } from '../../models/index.js';

interface AnalyticsFilters {
  today?: boolean;
  startDate?: Date;
  endDate?: Date;
}

export const getTotalRevenue = async (filters?: AnalyticsFilters) => {
  const whereClause: any = {
    isPaid: true,
    status: { [Op.in]: ['order-placed', 'shipped', 'delivered'] },
  };

  if (filters?.today) {
    const today = new Date();
    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000 - 1);
    whereClause.orderDate = { [Op.between]: [startOfDay, endOfDay] };
  } else if (filters?.startDate && filters?.endDate) {
    whereClause.orderDate = {
      [Op.between]: [filters.startDate, filters.endDate],
    };
  }

  const result = await Order.sum('total', { where: whereClause });
  return result || 0;
};

export const getTotalProfit = async (filters?: AnalyticsFilters) => {
  const whereClause: any = {
    isPaid: true,
    status: { [Op.in]: ['order-placed', 'shipped', 'delivered'] },
  };

  if (filters?.today) {
    const today = new Date();
    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000 - 1);
    whereClause.orderDate = { [Op.between]: [startOfDay, endOfDay] };
  } else if (filters?.startDate && filters?.endDate) {
    whereClause.orderDate = {
      [Op.between]: [filters.startDate, filters.endDate],
    };
  }

  // ✅ This matches your exact association setup
  const orderItems = await OrderItem.findAll({
    include: [
      {
        model: Order,
        where: whereClause,
      },
      {
        model: Product, // ✅ Your association: OrderItem.belongsTo(Product)
        attributes: ['costPrice'],
      },
    ],
  });

  let totalProfit = 0;
  orderItems.forEach((item) => {
    const product = item.get('Product') as Product;
    const profit = (item.price - product.costPrice) * item.qty;
    totalProfit += profit;
  });

  return totalProfit;
};

export const getOrderCounts = async (filters?: AnalyticsFilters) => {
  const whereClause: any = {};

  if (filters?.today) {
    const today = new Date();
    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000 - 1);
    whereClause.orderDate = { [Op.between]: [startOfDay, endOfDay] };
  } else if (filters?.startDate && filters?.endDate) {
    whereClause.orderDate = {
      [Op.between]: [filters.startDate, filters.endDate],
    };
  }

  const [pending, canceled, shipped, delivered, returned, total] =
    await Promise.all([
      Order.count({ where: { ...whereClause, status: 'pending' } }),
      Order.count({ where: { ...whereClause, status: 'canceled' } }),
      Order.count({ where: { ...whereClause, status: 'shipped' } }),
      Order.count({ where: { ...whereClause, status: 'delivered' } }),
      Order.count({ where: { ...whereClause, status: 'returned' } }),
      Order.count({ where: whereClause }),
    ]);

  return {
    pending,
    canceled,
    shipped,
    delivered,
    returned,
    total,
    orderPlaced: total - pending - canceled - shipped - delivered - returned,
  };
};

export const getDashboardAnalytics = async (filters?: AnalyticsFilters) => {
  const [totalRevenue, totalProfit, orderCounts] = await Promise.all([
    getTotalRevenue(filters),
    getTotalProfit(filters),
    getOrderCounts(filters),
  ]);

  return {
    revenue: {
      total: totalRevenue,
      profit: totalProfit,
      profitMargin: totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0,
    },
    orders: orderCounts,
  };
};
