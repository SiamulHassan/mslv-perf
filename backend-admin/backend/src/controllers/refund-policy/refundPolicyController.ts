import { Request, Response } from 'express';
import { RefundPolicy } from '../../models/index.js';

// Create
export const createRefundPolicy = async (req: Request, res: Response) => {
  try {
    const refundPolicy = await RefundPolicy.create(req.body);
    res.status(201).json(refundPolicy);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: 'Error creating refund policy', error: error.message });
  }
};

// Get All
export const getRefundPolicies = async (_req: Request, res: Response) => {
  try {
    const refundPolicies = await RefundPolicy.findAll();
    res.status(200).json(refundPolicies);
  } catch (error: any) {
    res.status(500).json({
      message: 'Error fetching refund policies',
      error: error.message,
    });
  }
};

// Get by ID
export const getRefundPolicyById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const refundPolicy = await RefundPolicy.findByPk(id);

    if (!refundPolicy) {
      return res.status(404).json({ message: 'Refund policy not found' });
    }

    res.status(200).json(refundPolicy);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: 'Error fetching refund policy', error: error.message });
  }
};

// Update
export const updateRefundPolicy = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const refundPolicy = await RefundPolicy.findByPk(id);

    if (!refundPolicy) {
      return res.status(404).json({ message: 'Refund policy not found' });
    }

    await refundPolicy.update(req.body);
    res.status(200).json(refundPolicy);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: 'Error updating refund policy', error: error.message });
  }
};

// Delete
export const deleteRefundPolicy = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const refundPolicy = await RefundPolicy.findByPk(id);

    if (!refundPolicy) {
      return res.status(404).json({ message: 'Refund policy not found' });
    }

    await refundPolicy.destroy();
    res.status(200).json({ message: 'Refund policy deleted successfully' });
  } catch (error: any) {
    res
      .status(500)
      .json({ message: 'Error deleting refund policy', error: error.message });
  }
};
