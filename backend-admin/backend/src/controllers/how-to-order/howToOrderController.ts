import { Request, Response } from 'express';
import { HowToOrder } from '../../models/index.js';

// Create
export const createHowToOrder = async (req: Request, res: Response) => {
  try {
    const howToOrder = await HowToOrder.create(req.body);
    res.status(201).json(howToOrder);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: 'Error creating HowToOrder', error: error.message });
  }
};

// Get All
export const getHowToOrders = async (_req: Request, res: Response) => {
  try {
    const list = await HowToOrder.findAll({ order: [['createdAt', 'DESC']] });
    res.json(list);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Get by ID
export const getHowToOrderById = async (req: Request, res: Response) => {
  try {
    const howToOrder = await HowToOrder.findByPk(req.params.id);
    if (!howToOrder) return res.status(404).json({ message: 'Not found' });
    res.json(howToOrder);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Update
export const updateHowToOrder = async (req: Request, res: Response) => {
  try {
    const howToOrder = await HowToOrder.findByPk(req.params.id);
    if (!howToOrder) return res.status(404).json({ message: 'Not found' });

    await howToOrder.update(req.body);
    res.json(howToOrder);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Delete
export const deleteHowToOrder = async (req: Request, res: Response) => {
  try {
    const howToOrder = await HowToOrder.findByPk(req.params.id);
    if (!howToOrder) return res.status(404).json({ message: 'Not found' });

    await howToOrder.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
