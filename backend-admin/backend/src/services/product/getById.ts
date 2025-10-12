import { Category, Product } from '../../models/index.js';

const getById = async (paramsId: any) => {
  const product = await Product.findByPk(paramsId, {
    include: [
      {
        model: Category,
        as: 'parent',
        attributes: ['id', 'name'],
      },
      {
        model: Category,
        as: 'subcategories',
        attributes: ['id', 'name'],
      },
    ],
  });
  return product;
};
export default getById;
