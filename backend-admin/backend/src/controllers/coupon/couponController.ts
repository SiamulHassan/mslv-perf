// src/controllers/couponController.ts
import { Request, Response } from 'express';
import { Category, Coupon } from '../../models/index.js';

// Interface for request body (helps with TypeScript typing)
interface CreateCouponRequest extends Request {
  body: any;
}

interface UpdateCouponRequest extends Request {
  body: Partial<any>; // Partial for optional updates
  params: { id: string };
}

// GET all coupons (with optional query filters, e.g., ?isActive=true)
export const getAllCoupons = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { isActive, code } = req.query; // Example filters
    const whereClause: any = {};

    if (isActive !== undefined) {
      whereClause.isActive = isActive === 'true';
    }
    if (code) {
      whereClause.code = code;
    }

    const coupons = await Coupon.findAll({
      where: whereClause,
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name'], // pick needed fields
        },
      ],
    });
    res.status(200).json({
      success: true,
      count: coupons.length,
      data: coupons,
    });
  } catch (error) {
    console.error('Error fetching coupons:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch coupons',
      error: (error as Error).message,
    });
  }
};

// GET coupon by ID
export const getCouponById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const coupon = await Coupon.findByPk(id);

    if (!coupon) {
      res.status(404).json({
        success: false,
        message: 'Coupon not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: coupon,
    });
  } catch (error) {
    console.error('Error fetching coupon:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch coupon',
      error: (error as Error).message,
    });
  }
};

// POST create a new coupon
export const createCoupon = async (
  req: CreateCouponRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      name,
      description,
      code,
      isActive,
      // maxAmount,
      minOrderValue,
      validFrom,
      validTill,
      maxUse,
      userId,
      categoryId,
    } = req.body;

    // Basic validation (expand with Joi in production)
    if (!name || !code) {
      res.status(400).json({
        success: false,
        message: 'Name and code are required',
      });
      return;
    }

    // Check if code already exists (unique constraint)
    const existingCoupon = await Coupon.findOne({ where: { code } });
    if (existingCoupon) {
      res.status(409).json({
        success: false,
        message: 'Coupon code already exists',
      });
      return;
    }

    const newCoupon = await Coupon.create({
      name,
      description,
      code,
      isActive: isActive === 'true' || isActive === true, // ensure boolean
      // maxAmount: maxAmount ? Number(maxAmount) : 0,
      minOrderValue: minOrderValue ? Number(minOrderValue) : 0,
      validFrom: new Date(validFrom),
      validTill: new Date(validTill),
      maxUse: maxUse ? Number(maxUse) : 999,
      userId,
      discountType: req.body.discountType ?? 'percentage',
      discountValue: req.body.discountValue
        ? Number(req.body.discountValue)
        : 0,
      categoryId: categoryId || null,
    });

    res.status(201).json({
      success: true,
      message: 'Coupon created successfully',
      data: newCoupon,
    });
  } catch (error) {
    console.error('Error creating coupon:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create coupon',
      error: (error as Error).message,
    });
  }
};

// PUT update a coupon by ID
export const updateCoupon = async (
  req: UpdateCouponRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Basic check for valid updates
    if (Object.keys(updates).length === 0) {
      res.status(400).json({
        success: false,
        message: 'No updates provided',
      });
      return;
    }

    const coupon = await Coupon.findByPk(id);
    if (!coupon) {
      res.status(404).json({
        success: false,
        message: 'Coupon not found',
      });
      return;
    }

    // Handle date updates safely
    if (updates.validFrom) updates.validFrom = new Date(updates.validFrom);
    if (updates.validTill) updates.validTill = new Date(updates.validTill);

    await coupon.update(updates);

    // Refresh the instance to get updated values
    const updatedCoupon = await Coupon.findByPk(id);

    res.status(200).json({
      success: true,
      message: 'Coupon updated successfully',
      data: updatedCoupon,
    });
  } catch (error) {
    console.error('Error updating coupon:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update coupon',
      error: (error as Error).message,
    });
  }
};

// DELETE coupon by ID
export const deleteCoupon = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const coupon = await Coupon.findByPk(id);

    if (!coupon) {
      res.status(404).json({
        success: false,
        message: 'Coupon not found',
      });
      return;
    }

    await coupon.destroy();

    res.status(200).json({
      success: true,
      message: 'Coupon deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting coupon:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete coupon',
      error: (error as Error).message,
    });
  }
};

export default {
  getAllCoupons,
  getCouponById,
  createCoupon,
  updateCoupon,
  deleteCoupon,
};
