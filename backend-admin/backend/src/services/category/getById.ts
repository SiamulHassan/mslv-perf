import { Category } from '../../models/index.js';

const getById = async (paramsId: any) => {
  const category = await Category.findByPk(paramsId, {
    include: [
      { model: Category, as: 'subcategories' },
      { model: Category, as: 'parent' },
    ],
  });
  return category;
};
export default getById;
