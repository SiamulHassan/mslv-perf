import { Product } from '../../models/index.js';
const createProduct = async (body: any) => {
  const {
    name,
    description,
    costPrice,
    regularPrice,
    sellPrice,
    images,
    size,
    color,
    categoryId,
    subCategoryId,
    isFeatured,
    coupons,
    // discount,
    // startDate,
    // endDate,
    productCode,
    producStock,
    gender,
    weight,
    length,
    width,
    height,
    tags,
    shippingClass,
    allowStock,
    lowStockAlert,
    sizeChart,
    status,
  } = body;

  // Generate slug from name
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim();

  // Calculate discounted price if discount exists
  let discountedPrice = sellPrice;
  // if (discount && discount > 0) {
  //   discountedPrice = sellPrice - (sellPrice * discount) / 100;
  // }

  // Process size and color arrays
  const processedSize = Array.isArray(size)
    ? size.filter((s) => s && s.trim()).map((s) => s.trim())
    : size
      ? [size.trim()]
      : [];

  const processedColor = Array.isArray(color)
    ? color.filter((c) => c && c.trim()).map((c) => c.trim())
    : color
      ? [color.trim()]
      : [];
  // console.log('processedSize::::::::::::', processedSize);
  // console.log('processedColor::::::::::::', processedColor);
  const product = await Product.create({
    name,
    description,
    costPrice: Number(regularPrice),
    regularPrice: Number(regularPrice),
    sellPrice: Number(sellPrice),
    images: images || [],
    size: processedSize.length > 0 ? processedSize : [], // Store as array or []
    color: processedColor.length > 0 ? processedColor : [], // Store as array or []
    categoryId,
    subCategoryId: subCategoryId || null,
    isFeatured: Boolean(isFeatured),
    coupons,
    discount: 0,
    startDate: null,
    endDate: null,
    productCode,
    producStock: Number(producStock) || 0,
    gender,
    slug,
    weight: weight ? Number(weight) : 0,
    length,
    width,
    height,
    tags: tags || [],
    shippingClass,
    allowStock: Boolean(allowStock),
    lowStockAlert: lowStockAlert ? Number(lowStockAlert) : undefined,
    discountedPrice,
    isActive: true,
    sizeChart,
    status: status || 'draft',
  });
  // console.log('db product::::::::::::', product);
  return product;
};

export default createProduct;
