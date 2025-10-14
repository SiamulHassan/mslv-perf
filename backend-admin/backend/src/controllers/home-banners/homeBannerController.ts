import { Request, Response } from 'express';
import HomeBanner from '../../models/home-banner/homeBanner.js';

// ✅ Create new banner
export const createBanner = async (req: Request, res: Response) => {
  try {
    const { image, link, priority } = req.body;

    if (!image) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const banner = await HomeBanner.create({ image, link, priority });
    return res.status(201).json(banner);
  } catch (error: any) {
    console.error('Error creating banner:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// ✅ Get all banners
export const getBanners = async (_req: Request, res: Response) => {
  try {
    const banners = await HomeBanner.findAll({
      order: [['priority', 'DESC']], // 👈 sort by priority
    });
    return res.status(200).json(banners);
  } catch (error: any) {
    console.error('Error fetching banners:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// ✅ Get banner by ID
export const getBannerById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const banner = await HomeBanner.findByPk(id);

    if (!banner) {
      return res.status(404).json({ message: 'Banner not found' });
    }

    return res.status(200).json(banner);
  } catch (error: any) {
    console.error('Error fetching banner:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// ✅ Update banner
export const updateBanner = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { image, link, priority } = req.body;

    const banner = await HomeBanner.findByPk(id);
    if (!banner) {
      return res.status(404).json({ message: 'Banner not found' });
    }

    banner.image = image ?? banner.image;
    banner.link = link ?? banner.link;
    banner.priority = priority ?? banner.priority;

    await banner.save();
    return res.status(200).json(banner);
  } catch (error: any) {
    console.error('Error updating banner:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// ✅ Delete banner
export const deleteBanner = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const banner = await HomeBanner.findByPk(id);

    if (!banner) {
      return res.status(404).json({ message: 'Banner not found' });
    }

    await banner.destroy();
    return res.status(200).json({ message: 'Banner deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting banner:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
