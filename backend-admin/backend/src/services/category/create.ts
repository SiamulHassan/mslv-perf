import { Category, Product } from '../../models/index.js';
// backend url portal e save
const createCategory = async (body: any) => {
  const {
    name,
    description,
    slug,
    parentId,
    image,
    imageIcon,
    tags,
    priority,
  } = body;

  const category = await Category.create({
    name,
    description,
    slug,
    parentId: parentId || null, // null => parent
    image,
    imageIcon,
    tags,
    priority,
    isActive: true,
    isDeleted: false,
  });
  return category;
};

export default createCategory;
