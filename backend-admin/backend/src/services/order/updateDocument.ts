import { Category } from '../../models/index.js';

const updateDocuments = async (paramsId: any, req: any, res: any) => {
  const category = await Category.findByPk(req.params.id);
  if (!category) return res.status(404).json({ error: 'Category not found' });
  const updateData = { ...req.body };
  if (updateData.priority === '') {
    updateData.priority = 0; // or null depending on your needs
  }
  const updated = await category.update(updateData);

  return updated;
};

export default updateDocuments;
