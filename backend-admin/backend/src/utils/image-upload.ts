import fs from 'fs';
import AWS from 'aws-sdk';
import express, { Request, Response } from 'express';
import multer from 'multer';
import sharp from 'sharp';
import File from '../models/File/file.js';

const router = express.Router();
const uploadFile = multer({ dest: 'from/' });

// Configure Cloudflare R2 connection
const r2 = new AWS.S3({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  signatureVersion: 'v4',
});

/* -------------------------------------------------------
   Get all files
------------------------------------------------------- */
router.get('/', async (req: Request, res: Response) => {
  try {
    const { folder, fileType, limit = 50, offset = 0 } = req.query;

    const whereConditions: any = { isActive: true };

    if (folder) whereConditions.folder = folder;
    if (fileType) whereConditions.fileType = fileType;

    const files = await File.findAll({
      where: whereConditions,
      limit: Number(limit),
      offset: Number(offset),
      order: [['createdAt', 'DESC']],
    });

    const totalCount = await File.count({ where: whereConditions });

    return res.status(200).json({
      message: 'Files fetched successfully',
      data: files,
      pagination: {
        total: totalCount,
        limit: Number(limit),
        offset: Number(offset),
        hasMore: Number(offset) + Number(limit) < totalCount,
      },
    });
  } catch (e: any) {
    console.error(e.message);
    return res.status(500).json({ message: e.message });
  }
});

/* -------------------------------------------------------
   Get single file by ID
------------------------------------------------------- */
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const file = await File.findByPk(req.params.id);
    if (!file) return res.status(404).json({ message: 'File not found' });

    return res.status(200).json({
      message: 'File fetched successfully',
      data: file,
    });
  } catch (e: any) {
    console.error(e.message);
    return res.status(500).json({ message: e.message });
  }
});

/* -------------------------------------------------------
   Upload file to Cloudflare R2
------------------------------------------------------- */
router.post(
  '/',
  uploadFile.single('image'),
  async (req: any, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const fileName = `${req.file.originalname.split('.')[0]}_${Date.now()}.webp`;

      // Convert image to WebP
      const buffer = await sharp(req.file.path)
        .webp({ quality: 50, force: true, alphaQuality: 80 })
        .toBuffer();

      const params = {
        Bucket: process.env.R2_BUCKET_NAME!,
        Key: fileName,
        Body: buffer,
        ContentType: 'image/webp',
      };

      const uploadResult = await r2.upload(params).promise();

      // Determine file type
      let fileType: 'image' | 'document' | 'video' = 'image';
      if (req.file.mimetype.startsWith('video/')) fileType = 'video';
      else if (req.file.mimetype.startsWith('application/'))
        fileType = 'document';

      // Public URL construction
      const fileUrl = `${process.env.R2_PUBLIC_URL}/${fileName}`;

      // Save to DB
      const newFile = await File.create({
        name: fileName,
        url: fileUrl,
        key: fileName,
        type: 'image/webp',
        fileType,
        bucket: process.env.R2_BUCKET_NAME,
        size: buffer.length,
        folder: req.body.folder || 'products',
        isActive: true,
      });

      // Remove temp file
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);

      return res.status(200).json({
        message: 'File uploaded successfully to Cloudflare R2',
        data: newFile,
      });
    } catch (e: any) {
      console.error(e.message);
      if (req?.file?.path && fs.existsSync(req.file.path))
        fs.unlinkSync(req.file.path);
      return res.status(500).json({ message: e.message });
    }
  }
);

/* -------------------------------------------------------
   Delete file from R2
------------------------------------------------------- */
router.delete('/:key', async (req: Request, res: Response) => {
  try {
    const file = await File.findOne({ where: { key: req.params.key } });
    if (!file)
      return res.status(404).json({ message: 'File not found in database' });

    const params = { Bucket: process.env.R2_BUCKET_NAME!, Key: req.params.key };

    await r2.deleteObject(params).promise();

    await file.update({ isActive: false });

    return res.status(200).json({
      message: 'File deleted successfully from Cloudflare R2',
      data: file,
    });
  } catch (e: any) {
    console.error(e.message);
    return res.status(500).json({ message: e.message });
  }
});

/* -------------------------------------------------------
   Update file metadata
------------------------------------------------------- */
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { name, description, folder, isActive } = req.body;
    const file = await File.findByPk(req.params.id);
    if (!file) return res.status(404).json({ message: 'File not found' });

    await file.update({
      ...(name !== undefined && { name }),
      ...(description !== undefined && { description }),
      ...(folder !== undefined && { folder }),
      ...(isActive !== undefined && { isActive }),
    });

    return res.status(200).json({
      message: 'File updated successfully',
      data: file,
    });
  } catch (e: any) {
    console.error(e.message);
    return res.status(500).json({ message: e.message });
  }
});

/* -------------------------------------------------------
   Stats routes (not supported for R2)
------------------------------------------------------- */
router.get('/stats/storage', async (req: Request, res: Response) => {
  return res.status(501).json({
    message:
      'Cloudflare R2 does not provide storage metrics via API. Use Cloudflare Dashboard.',
  });
});

router.get('/stats/cost', async (req: Request, res: Response) => {
  return res.status(501).json({
    message:
      'Cloudflare R2 does not provide cost metrics via API. Use Cloudflare Dashboard.',
  });
});

export default router;
