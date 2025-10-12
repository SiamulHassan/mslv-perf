import { Banner } from '../../models/index.js';

const getBanner = async (req: any) => {
  const { limit, offset, page, order } = (req as any).pagination;

  const { rows: banners, count: totalDocs } = await Banner.findAndCountAll({
    limit,
    offset,
    order,
  });
  return {
    success: true,
    doc: banners,
    docsInPage: banners.length,
    totalDocs,
    currentPage: page,
    limit: limit,
    totalPages: Math.ceil(totalDocs / limit),
  };
};
export default getBanner;
