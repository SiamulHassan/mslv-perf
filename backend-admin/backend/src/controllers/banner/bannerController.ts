import { Request, Response } from 'express';
import { createBanner, getBanner, updateBanner } from '../../services/banner/index.js';

// CREATE banner
export const handleCreateBanner = async (req: Request, res: Response) => {
  try {
    const banner = await createBanner(req.body);
    return res.status(201).json({
      message: 'banner created successfully',
      data: banner,
    });
  } catch (error: any) {
    console.error('Error creating banner:', error);
    return res.status(500).json({ message: error.message });
  }
};

// GET all banner
export const handleGetBanner = async (req: Request, res: Response) => {
  try {
    const banner = await getBanner(req);
    res.status(200).json(banner);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// // UPDATE banner
export const handleUpdateBanner = async (req: Request, res: Response) => {
  try {
    const banner = await updateBanner(req.params.id, req, res);
    res.status(200).json(banner);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// // DELETE banner
// export const deleteBanner = async (req: Request, res: Response) => {
//   try {
//     const banner = await Banner.findByPk(req.params.id);
//     if (!banner) return res.status(404).json({ error: 'banner not found' });
//     await banner.destroy();
//     res.json({ message: 'Banner deleted successfully' });
//   } catch (error: any) {
//     res.status(500).json({ error: error.message });
//   }
// };
