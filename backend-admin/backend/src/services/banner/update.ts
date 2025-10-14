import { Banner } from '../../models/index.js';

const updateBanner = async (paramsId: any, req: any, res: any) => {
  const banner = await Banner.findByPk(paramsId);
  if (!banner) return res.status(404).json({ error: 'Banner not found' });
  const updateData = { ...req.body };
  if (updateData.priority === '') {
    updateData.priority = 0; // or null depending on your needs
  }
  const updated = await banner.update(updateData);

  return updated;
};

export default updateBanner;
