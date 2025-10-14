import { Coupon, Order, OrderItem, User } from '../../models/index.js';
import { Op } from 'sequelize';

const getDocument = async (req: any) => {
  const { limit, offset, page, order } = req.pagination;
  const { filterByDate, userId } = req.query; // e.g. filterByDate = 'today' | 'all'
// console.log('object')
  let whereClause: any = {};

  if (filterByDate === 'today') {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    whereClause.createdAt = {
      [Op.between]: [startOfToday, endOfToday],
    };
  }
  // ✅ Filter by userId (can be null)
  if (userId === 'null') {
    whereClause.userId = null;
  } else if (userId) {
    whereClause.userId = userId;
  }
  // Use findAndCountAll for pagination
  const { rows: orders, count: totalDocs } = await Order.findAndCountAll({
    where: whereClause,
    include: [
      { model: OrderItem, as: 'items' },
      { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      // { model: Coupon, as: 'coupon' },
    ],
    limit,
    offset,
    order: order ?? [['createdAt', 'DESC']], // fallback order
  });

  return {
    success: true,
    doc: orders,
    docsInPage: orders.length,
    totalDocs,
    currentPage: page,
    limit: limit,
    totalPages: Math.ceil(totalDocs / limit),
  };
};

export default getDocument;

// import { Coupon, Order, OrderItem } from '../../models/index.js';

// const getDocument = async (req: any) => {
//   const { limit, offset, page, order } = req.pagination;

//   // Use findAndCountAll for pagination
//   const { rows: orders, count: totalDocs } = await Order.findAndCountAll({
//     include: [
//       { model: OrderItem, as: 'items', order: [['createdAt', 'DESC']] },
//       // { model: Coupon, as: 'coupon' },
//     ],
//     limit,
//     offset,
//     order,
//   });
//   return {
//     success: true,
//     doc: orders,
//     docsInPage: orders.length,
//     totalDocs,
//     currentPage: page,
//     limit: limit,
//     totalPages: Math.ceil(totalDocs / limit),
//   };
// };

// export default getDocument;
