import { Op } from 'sequelize';
import { Category, Collection, Product } from '../../models/index.js';
import ProductVariation from '../../models/product/productVariation.js';

const getProducts = async (req: any) => {
  const { limit, offset, page, order, filters } = (req as any).pagination;
  // console.log('filters:::::::::::::', filters);
  // Build where clause for main product filtering
  let whereClause: any = {};
  //regularPrice//sellPrice
  // Price range filter
  if (filters.price) {
    whereClause.regularPrice = {};
    if (filters.price.min !== undefined) {
      whereClause.regularPrice[Op.gte] = filters.price.min;
    }
    if (filters.price.max !== undefined) {
      whereClause.regularPrice[Op.lte] = filters.price.max;
    }
  }

  // Color filter - assuming color field exists in Product model
  if (filters.colors && filters.colors.length > 0) {
    whereClause.color = { [Op.in]: filters.colors };
  }
  //category filter
  if (filters.categoryId) {
    whereClause.categoryId = filters.categoryId;
  }
  //sub category filter
  if (filters.subCategoryId) {
    whereClause.subCategoryId = filters.subCategoryId;
  }

  // Size filter - assuming size field exists in Product model
  if (filters.sizes && filters.sizes.length > 0) {
    whereClause.size = { [Op.in]: filters.sizes };
  }

  // Search filter (search in name and description)
  if (filters.search) {
    whereClause[Op.or] = [{ name: { [Op.iLike]: `%${filters.search}%` } }];
  }

  // Build include array with conditional filters
  const includeArray: any[] = [
    {
      model: Category,
      as: 'parent',
      attributes: ['id', 'name'],
    },
    {
      model: Category,
      as: 'subcategories',
      attributes: ['id', 'name'],
    },
    {
      model: Collection,
      as: 'collections',
      attributes: ['id', 'name'],
      through: { attributes: [] },
      ...(filters.collectionName && {
        where: {
          name: { [Op.iLike]: `%${filters.collectionName}%` }, // case-insensitive search
        },
        required: true, // ensures only products that have this collection are returned
      }),
    },
    // {
    //   model: Collection,
    //   as: 'collections',
    //   // attributes: ['id', 'name'],
    //   through: { attributes: [] },
    // },
  ];

  const { rows: products, count: totalDocs } = await Product.findAndCountAll({
    where: whereClause,
    include: includeArray,
    limit,
    offset,
    order,
    distinct: true, // Important when using includes to get accurate count
  });
  // console.log('filter products:::::::::::', products);
  return {
    success: true,
    doc: products,
    docsInPage: products.length,
    totalDocs,
    currentPage: page,
    limit: limit,
    totalPages: Math.ceil(totalDocs / limit),
    appliedFilters: filters,
  };
};
export default getProducts;
