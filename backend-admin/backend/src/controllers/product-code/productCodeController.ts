import { Request, Response } from 'express';
import { ProductCode } from '../../models/index.js';
import getDocument from '../../services/product-code/getDocument.js';

// Generate a new code
export const generateCode = async (req: Request, res: Response) => {
  try {
    const newCode = await ProductCode.create();
    res.status(201).json({ success: true, code: newCode.code });
  } catch (error) {
    console.error('Error generating code:', error);
    res.status(500).json({ success: false, error: 'Failed to generate code' });
  }
};

// Get all unused codes
export const getCodes = async (req: Request, res: Response) => {
  try {
    const codes = await getDocument(req);
    // const codes = await ProductCode.findAll({ where: { isUsed: false } });
    res.json({ success: true, codes });
  } catch (error) {
    console.error('Error fetching codes:', error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
};
export const deleteCode = async (req: Request, res: Response) => {
  try {
    const productCode = await ProductCode.findByPk(req.params.id);
    if (!productCode)
      return res.status(404).json({ error: 'productCode not found' });
    await productCode.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
// Mark a code as used (when assigned to a product)
// export const useCode = async (req: Request, res: Response) => {
//   try {
//     const { code } = req.params;
//     const productCode = await ProductCode.findOne({ where: { code } });

//     if (!productCode) {
//       return res
//         .status(404)
//         .json({ success: false, message: 'Code not found' });
//     }

//     if (productCode.isUsed) {
//       return res
//         .status(400)
//         .json({ success: false, message: 'Code already used' });
//     }

//     productCode.isUsed = true;
//     await productCode.save();

//     res.json({ success: true, code: productCode.code });
//   } catch (error) {
//     console.error('Error using code:', error);
//     res.status(500).json({ success: false, error: 'Internal Server Error' });
//   }
// };
