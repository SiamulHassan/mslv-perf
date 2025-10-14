// controllers/blogController.ts
import { Request, Response } from 'express';
import { Blog } from '../../models/index.js';

// Create blog
export const createBlog = async (req: Request, res: Response) => {
  try {
    const { title, content, image } = req.body;

    const blog = await Blog.create({ title, content, image });

    res.status(201).json({
      message: 'Blog created successfully',
      data: blog,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get all blogs
export const getBlogs = async (_req: Request, res: Response) => {
  try {
    const blogs = await Blog.findAll({ order: [['createdAt', 'DESC']] });
    res.json(blogs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get blog by ID
export const getBlogById = async (req: Request, res: Response) => {
  try {
    const blog = await Blog.findByPk(req.params.id);

    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    res.json(blog);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Update blog
export const updateBlog = async (req: Request, res: Response) => {
  try {
    const { title, content, image } = req.body;
    const blog = await Blog.findByPk(req.params.id);

    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    await blog.update({ title, content, image });

    res.json({ message: 'Blog updated successfully', data: blog });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Delete blog
export const deleteBlog = async (req: Request, res: Response) => {
  try {
    const blog = await Blog.findByPk(req.params.id);

    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    await blog.destroy();

    res.json({ message: 'Blog deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
