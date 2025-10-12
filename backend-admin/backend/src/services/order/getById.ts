import { Order, OrderItem } from '../../models/index.js';

const getById = async (paramsId: any) => {
  const order = await Order.findByPk(paramsId, {
    include: [{ model: OrderItem, as: 'items' }],
  });
  return order;
};
export default getById;
