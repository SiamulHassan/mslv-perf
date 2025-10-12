import { Banner } from '../../models/index.js';

const createBanner = async (body: any) => {
  const { link, images } = body;

  const product = await Banner.create({
    link,
    images: images || [],
  });
  return product;
};

export default createBanner;
