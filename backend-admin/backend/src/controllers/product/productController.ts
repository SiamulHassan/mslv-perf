import { Request, Response } from 'express';
import { Product } from '../../models/product/index.js';
import {
  createProduct,
  getById,
  getProducts,
  updateProducts,
} from '../../services/product/index.js';
import { Op, Sequelize } from 'sequelize';

// general -ui
// CREATE Product
export const handleCreateProduct = async (req: Request, res: Response) => {
  try {
    const product = await createProduct(req.body);
    return res.status(201).json({
      message: 'Product created successfully',
      data: product,
    });
  } catch (error: any) {
    console.error('Error creating product:', error);
    return res.status(500).json({ message: error.message });
  }
};

// GET all Products
export const handleGetProducts = async (req: Request, res: Response) => {
  try {
    const products = await getProducts(req);
    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
// GET colors Products
// export const handleGetColors = async (req: Request, res: Response) => {
//   try {
//     const result = await Product.findAll({
//       attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('color')), 'color']],
//       raw: true, // returns plain objects, not Sequelize instances
//     });
//     // console.log('productColors', productColors);
//     res.status(200).json(result);
//   } catch (error: any) {
//     res.status(500).json({ error: error.message });
//   }
// };
// GET colors Products - Updated to handle array of colors
export const handleGetColors = async (req: Request, res: Response) => {
  try {
    // Get all products with non-null colors
    const products = await Product.findAll({
      attributes: ['color'],
      raw: true,
    });
    // console.log('color product:::::::::::', products);
    // Extract unique colors from arrays
    const allColors = new Set<string>();
    products.forEach((product: any) => {
      if (product.color && Array.isArray(product.color)) {
        product.color.forEach((color: string) => {
          if (color && color.trim()) {
            allColors.add(color.trim());
          }
        });
      }
    });

    // Convert Set to Array and sort
    const uniqueColors = Array.from(allColors).sort();
    // console.log('color product unique:::::::::::', uniqueColors);
    // res.status(200).json(uniqueColors.map((color) => ({ color })));
    res.status(200).json(uniqueColors.map((color) => ({ color })));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
// GET sizes Products - Updated to handle array of sizes
export const handleGetSizes = async (req: Request, res: Response) => {
  try {
    // Get all products with non-null sizes
    const products = await Product.findAll({
      attributes: ['size'],
      raw: true,
    });

    // Extract unique sizes from arrays
    const allSizes = new Set<string>();
    products.forEach((product: any) => {
      if (product.size && Array.isArray(product.size)) {
        product.size.forEach((size: string) => {
          if (size && size.trim()) {
            allSizes.add(size.trim());
          }
        });
      }
    });

    // Convert Set to Array and sort (with custom sorting for clothing sizes)
    const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
    const uniqueSizes = Array.from(allSizes).sort((a, b) => {
      const aIndex = sizeOrder.indexOf(a);
      const bIndex = sizeOrder.indexOf(b);

      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex;
      } else if (aIndex !== -1) {
        return -1;
      } else if (bIndex !== -1) {
        return 1;
      } else {
        return a.localeCompare(b);
      }
    });

    res.status(200).json(uniqueSizes.map((size) => ({ size })));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
// // GET sizes Products
// export const handleGetSizes = async (req: Request, res: Response) => {
//   try {
//     const productSizes = await Product.findAll({
//       attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('size')), 'size']],
//       raw: true, // returns plain objects, not Sequelize instances
//     });
//     // console.log('productColors', productColors);
//     res.status(200).json(productSizes);
//   } catch (error: any) {
//     res.status(500).json({ error: error.message });
//   }
// };

// GET single Product by id
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await getById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.status(200).json(product);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Product
export const handleUpdateProduct = async (req: Request, res: Response) => {
  try {
    const product = await updateProducts(req.params.id, req, res);
    res.status(200).json(product);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE Product
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// GET products with revenue and profit calculations
export const handleGetProductsWithFinancials = async (
  req: Request,
  res: Response
) => {
  try {
    const products = await Product.findAll({
      attributes: {
        include: [
          // Include virtual fields for revenue and profit
          [
            Sequelize.literal(
              '(CASE WHEN "producStock" > 0 THEN true ELSE false END)'
            ),
            'inStock',
          ],
          [
            Sequelize.literal(
              '(COALESCE("discountedPrice", "sellPrice") * "producStock")'
            ),
            'totalRevenue',
          ],
          [
            Sequelize.literal(
              '((COALESCE("discountedPrice", "sellPrice") - "regularPrice") * "producStock")'
            ),
            'totalProfit',
          ],
        ],
      },
    });

    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// GET overall financial summary
export const handleGetFinancialSummary = async (
  req: Request,
  res: Response
) => {
  try {
    const summary = await Product.findAll({
      attributes: [
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'totalProducts'],
        [
          Sequelize.fn(
            'SUM',
            Sequelize.literal(
              'COALESCE("discountedPrice", "sellPrice") * "producStock"'
            )
          ),
          'totalRevenue',
        ],
        [
          Sequelize.fn(
            'SUM',
            Sequelize.literal(
              '(COALESCE("discountedPrice", "sellPrice") - "regularPrice") * "producStock"'
            )
          ),
          'totalProfit',
        ],
        [Sequelize.fn('SUM', Sequelize.col('producStock')), 'totalStock'],
        [Sequelize.fn('AVG', Sequelize.col('sellPrice')), 'averagePrice'],
      ],
      where: {
        isActive: true,
      },
      raw: true,
    });

    const activeProducts = await Product.count({
      where: {
        isActive: true,
        producStock: {
          [Op.gt]: 0,
        },
      },
    });

    const result = {
      ...summary[0],
      productsInStock: activeProducts,
      averageProfitMargin:
        summary[0].totalRevenue > 0
          ? ((summary[0].totalProfit / summary[0].totalRevenue) * 100).toFixed(
              2
            ) + '%'
          : '0%',
    };

    res.status(200).json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
