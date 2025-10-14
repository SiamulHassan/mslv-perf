// category controller
import { ProductCode } from '../../models/index.js';
import { Op } from 'sequelize';

const getDocument = async (req: any) => {
  const { limit = 10, offset, page, order } = req.pagination;
  let where: any = {};
  // Use findAndCountAll for pagination
  const { rows: productCode, count: totalDocs } =
    await ProductCode.findAndCountAll({
      where,
      limit,
      offset,
      order,
      distinct: true, // ensures correct count when using include
    });

  return {
    success: true,
    doc: productCode,
    docsInPage: productCode.length,
    totalDocs,
    currentPage: page,
    limit: limit,
    totalPages: Math.ceil(totalDocs / limit),
  };
};

export default getDocument;

// import { Category, Collection, Product } from '../../models/index.js';
// import { Op } from 'sequelize';
// const getDocument = async (req: any) => {
//   const { limit, offset, page, order } = (req as any).pagination;
//   const { type } = req.query; // ?type=parent | sub | all

//   let where: any = { isDeleted: false };

//   if (type === 'parent') {
//     where.parentId = null;
//   } else if (type === 'sub') {
//     where.parentId = { [Op.not]: null }; // Sequelize operator
//   }

//   const categories = await Category.findAll({
//     where,
//     include: [
//       {
//         model: Category,
//         as: 'subcategories', // match association alias
//       },
//       {
//         model: Category,
//         as: 'parent', // parent relation alias
//       },
//     ],
//   });
//   return categories;
// };
// export default getDocument;
