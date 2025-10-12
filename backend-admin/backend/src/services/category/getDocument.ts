// category controller
import { Category } from '../../models/index.js';
import { Op } from 'sequelize';

const getDocument = async (req: any) => {
  const { limit, offset, page, order } = req.pagination;
  const { type } = req.query; // ?type=parent | sub | all

  let where: any = { isDeleted: false };

  if (type === 'parent') {
    where.parentId = null;
  } else if (type === 'sub') {
    where.parentId = { [Op.not]: null };
  }

  // Use findAndCountAll for pagination
  const { rows: categories, count: totalDocs } = await Category.findAndCountAll(
    {
      where,
      include: [
        {
          model: Category,
          as: 'subcategories',
        },
        {
          model: Category,
          as: 'parent',
        },
      ],
      limit,
      offset,
      order,
      distinct: true, // ensures correct count when using include
    }
  );

  return {
    success: true,
    doc: categories,
    docsInPage: categories.length,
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
