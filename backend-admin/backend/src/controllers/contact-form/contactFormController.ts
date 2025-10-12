import { Request, Response } from 'express';
import { ContactForm } from '../../models/index.js';


// ✅ Create a new contact form entry
export const createContactForm = async (req: Request, res: Response) => {
  try {
    const { name, phone, email, message } = req.body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const contact = await ContactForm.create({
      name,
      phone,
      email,
      message,
    });

    res.status(201).json(contact);
  } catch (error: any) {
    console.error('Error creating contact form:', error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get all contact form entries
export const getAllContactForms = async (_req: Request, res: Response) => {
  try {
    const contacts = await ContactForm.findAll({ order: [['createdAt', 'DESC']] });
    res.status(200).json(contacts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get single contact form by ID
export const getContactFormById = async (req: Request, res: Response) => {
  try {
    const contact = await ContactForm.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });

    res.status(200).json(contact);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete contact form by ID
export const deleteContactForm = async (req: Request, res: Response) => {
  try {
    const contact = await ContactForm.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });

    await contact.destroy();
    res.status(200).json({ message: 'Contact deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
