import { Product } from '../../models/index.js';

const updateProducts = async (paramsId: any, req: any, res: any) => {
  const product = await Product.findByPk(String(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  // 🟢 Clean up empty strings for UUID fields
  const cleanedBody = { ...req.body };
  if (cleanedBody.subCategoryId === '') {
    cleanedBody.subCategoryId = null;
  }
  const updatedProduct = await product.update(cleanedBody);
  return updatedProduct;
};

export default updateProducts;
