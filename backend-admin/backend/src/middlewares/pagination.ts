// middlewares/pagination.ts - Updated to handle filters
import { Request, Response, NextFunction } from 'express';
import { Op } from 'sequelize';

export interface PaginationQuery {
  limit: number;
  offset: number;
  page: number;
  order: any;
  filters: {
    price?: { min: number; max: number };
    colors?: string[];
    sizes?: string[];
    search?: string;
  };
}

export const paginationMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let {
    page = '1',
    limit = '10',
    sort = '-createdAt',
    minPrice,
    maxPrice,
    colors,
    sizes,
    search,
    categoryId,
    subCategoryId,
    collectionName,
  } = req.query;

  // Normalize sort value
  const sortStr = Array.isArray(sort) ? sort[0] : String(sort);
  let order: any = [['createdAt', 'DESC']];

  if (sortStr) {
    if (typeof sortStr === 'string' && sortStr.startsWith('-')) {
      order = [[sortStr.substring(1), 'DESC']];
    } else {
      order = [[sortStr, 'ASC']];
    }
  }

  const pageNum = Math.max(parseInt(page as string, 10) || 1, 1);
  const pageSize = Math.max(parseInt(limit as string, 10) || 10, 1);

  // Parse filters
  const filters: any = {};

  // Price range filter
  if (minPrice || maxPrice) {
    filters.price = {};
    if (minPrice) filters.price.min = parseFloat(minPrice as string);
    if (maxPrice) filters.price.max = parseFloat(maxPrice as string);
  }

  // Colors filter (handle both string and array)
  if (colors) {
    if (Array.isArray(colors)) {
      filters.colors = colors;
    } else {
      filters.colors = (colors as string).split(',');
    }
  }
  // category filter
  if (categoryId) {
    filters.categoryId = String(categoryId);
  }
  // sub category filter
  if (subCategoryId) {
    filters.subCategoryId = String(subCategoryId);
  }
  // collection name
  if (collectionName) {
    filters.collectionName = collectionName;
  }

  // Sizes filter (handle both string and array)
  if (sizes) {
    if (Array.isArray(sizes)) {
      filters.sizes = sizes;
    } else {
      filters.sizes = (sizes as string).split(',');
    }
  }

  // Search filter
  if (search) {
    filters.search = search as string;
  }

  (req as any).pagination = {
    limit: pageSize,
    offset: (pageNum - 1) * pageSize,
    page: pageNum,
    order,
    filters,
  };

  next();
};

////////////////// v1
// // middlewares/pagination.ts
// import { Request, Response, NextFunction } from 'express';

// export interface PaginationQuery {
//   limit: number;
//   offset: number;
//   page: number;
// }

// export const paginationMiddleware = (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   let { page = '1', limit = '10', sort = '-createdAt' } = req.query;
//   // Normalize values to string
//   const sortStr = Array.isArray(sort) ? sort[0] : String(sort);
//   // Convert sort (e.g. "-createdAt" => DESC, "name" => ASC)
//   let order: any = [['createdAt', 'DESC']];
//   if (sortStr) {
//     if (typeof sortStr === 'string' && sortStr.startsWith('-')) {
//       order = [[sortStr.substring(1), 'DESC']];
//     } else {
//       order = [[sortStr, 'ASC']];
//     }
//   }

//   const pageNum = Math.max(parseInt(page as string, 10) || 1, 1);
//   const pageSize = Math.max(parseInt(limit as string, 10) || 10, 1);

//   (req as any).pagination = {
//     limit: pageSize,
//     offset: (pageNum - 1) * pageSize,
//     page: pageNum,
//     order,
//   };

//   next();
// };
