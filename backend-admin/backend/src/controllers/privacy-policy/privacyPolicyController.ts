import { Request, Response } from 'express';
import PrivacyPolicy from '../../models/privacy-policy/privacyPolicy.js'; // your file is refundPolicy.ts

// Create
export const createPrivacyPolicy = async (req: Request, res: Response) => {
  try {
    const policy = await PrivacyPolicy.create(req.body);
    res.status(201).json({ success: true, data: policy });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, error: 'Failed to create privacy policy' });
  }
};

// Get all
export const getPrivacyPolicies = async (_req: Request, res: Response) => {
  try {
    const policies = await PrivacyPolicy.findAll();
    res.json({ success: true, data: policies });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, error: 'Failed to fetch privacy policies' });
  }
};

// Get one
export const getPrivacyPolicyById = async (req: Request, res: Response) => {
  try {
    const policy = await PrivacyPolicy.findByPk(req.params.id);
    if (!policy)
      return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, data: policy });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, error: 'Failed to fetch privacy policy' });
  }
};

// Update
export const updatePrivacyPolicy = async (req: Request, res: Response) => {
  try {
    const policy = await PrivacyPolicy.findByPk(req.params.id);
    if (!policy)
      return res.status(404).json({ success: false, error: 'Not found' });

    await policy.update(req.body);
    res.json({ success: true, data: policy });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, error: 'Failed to update privacy policy' });
  }
};

// Delete
export const deletePrivacyPolicy = async (req: Request, res: Response) => {
  try {
    const policy = await PrivacyPolicy.findByPk(req.params.id);
    if (!policy)
      return res.status(404).json({ success: false, error: 'Not found' });

    await policy.destroy();
    res.json({ success: true, message: 'Privacy policy deleted' });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, error: 'Failed to delete privacy policy' });
  }
};
