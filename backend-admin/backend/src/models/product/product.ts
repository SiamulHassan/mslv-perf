// src/models/product.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';
// import { Category } from '../category/index.js';

interface SizeEntry {
  chest?: number;
  length?: number;
  sleeve?: number;
}

interface ProductAttributes {
  id: string;
  name: string;
  description?: string;
  regularPrice: number;
  sellPrice: number;
  costPrice: number;
  images?: string[];
  size?: string[]; // Changed to array of strings
  color?: string[]; // Changed to array of strings
  categoryId: string;
  subCategoryId?: string | null;
  isFeatured: boolean;
  coupons?: string;
  discount?: number;
  startDate?: Date | null;
  endDate?: Date | null;
  productCode?: string;
  producStock?: number;
  gender?: string;
  slug?: string;
  weight?: number;
  length?: string;
  width?: string;
  height?: string;
  tags?: string[];
  shippingClass?: string;
  allowStock: boolean;
  lowStockAlert?: number;
  discountedPrice?: number;

  isActive: boolean;
  status?: 'draft' | 'published';
  sizeChart?: {
    S?: SizeEntry;
    M?: SizeEntry;
    L?: SizeEntry;
    XL?: SizeEntry;
    XXL?: SizeEntry;
    [k: string]: SizeEntry | undefined;
  };

  // computed/virtual fields // pul
  inStock?: boolean;
  totalStock?: number;
  totalRevenue?: number; // New field for total revenue calculation
  totalProfit?: number; // New field for total profit calculation

  createdAt?: Date;
  updatedAt?: Date;
}

type ProductCreationAttributes = Optional<
  ProductAttributes,
  | 'id'
  | 'description'
  | 'images'
  | 'size'
  | 'color'
  | 'subCategoryId'
  | 'isFeatured'
  | 'coupons'
  | 'discount'
  | 'startDate'
  | 'endDate'
  | 'productCode'
  | 'producStock'
  | 'gender'
  | 'slug'
  | 'weight'
  | 'length'
  | 'width'
  | 'height'
  | 'tags'
  | 'allowStock'
  | 'lowStockAlert'
  | 'discountedPrice'
  | 'isActive'
  | 'sizeChart'
  | 'shippingClass'
  | 'status'
>;

class Product
  extends Model<ProductAttributes, ProductCreationAttributes>
  implements ProductAttributes
{
  public id!: string;
  public name!: string;
  public description?: string;
  public regularPrice!: number;
  public sellPrice!: number;
  public images?: string[];
  public size?: string[]; // Changed to array of strings
  public color?: string[]; // Changed to array of strings
  public categoryId!: string;
  public subCategoryId?: string | null;
  public isFeatured!: boolean;
  public coupons?: string;
  public discount?: number;
  public startDate?: Date | null;
  public endDate?: Date | null;
  public productCode?: string;
  // public producStock?: number;
  public shippingClass?: string;
  public gender?: string;
  public slug?: string;
  public weight?: number;
  public length?: string;
  public width?: string;
  public height?: string;
  public tags?: string[];
  public allowStock!: boolean;
  public lowStockAlert?: number;
  public discountedPrice?: number;
  public isActive!: boolean;
  public sizeChart?: ProductAttributes['sizeChart'];
  public inStock!: boolean;
  public totalStock!: number;
  public totalRevenue!: number;
  public totalProfit!: number;
  public costPrice!: number;
  public status!: 'draft' | 'published';

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  declare producStock: number;
}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    name: { type: DataTypes.STRING, allowNull: false },
    description: DataTypes.TEXT,

    costPrice: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
    regularPrice: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
    sellPrice: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },

    images: DataTypes.ARRAY(DataTypes.STRING),
    size: DataTypes.ARRAY(DataTypes.STRING), // Changed to array
    color: DataTypes.ARRAY(DataTypes.STRING), // Changed to array

    categoryId: { type: DataTypes.UUID, allowNull: false },
    subCategoryId: { type: DataTypes.UUID, allowNull: true },

    isFeatured: { type: DataTypes.BOOLEAN, defaultValue: false },
    coupons: DataTypes.STRING,
    discount: { type: DataTypes.FLOAT, defaultValue: 0 },
    startDate: DataTypes.DATE,
    endDate: DataTypes.DATE,

    productCode: DataTypes.STRING,
    producStock: { type: DataTypes.INTEGER, defaultValue: 0 }, //

    gender: DataTypes.STRING,
    slug: { type: DataTypes.STRING, unique: true },

    weight: { type: DataTypes.FLOAT, defaultValue: 0 },
    // dimention
    length: DataTypes.STRING,
    width: DataTypes.STRING,
    height: DataTypes.STRING,

    // shipping class
    shippingClass: {
      type: DataTypes.STRING,
    },

    tags: DataTypes.ARRAY(DataTypes.STRING),

    allowStock: { type: DataTypes.BOOLEAN, defaultValue: true },
    lowStockAlert: DataTypes.INTEGER,
    discountedPrice: DataTypes.FLOAT,
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },

    // size chart as JSONB (store S/M/L/... objects with chest/length/sleeve)
    sizeChart: { type: DataTypes.JSONB, allowNull: true },
    status: {
      type: DataTypes.ENUM('draft', 'published'),
      defaultValue: 'draft', // ✅ default
      allowNull: false,
    },
    // VIRTUAL computed fields (they won't be stored in DB but will be available on instances/toJSON)
    inStock: {
      type: DataTypes.VIRTUAL,
      get(this: any) {
        const prod = this.getDataValue('producStock') ?? 0;
        return prod > 0;
      },
    },
  },
  {
    sequelize,
    tableName: 'products',
    timestamps: true,
    hooks: {
      beforeCreate: (product: Product) => {
        if (!product.slug && product.name) {
          product.slug = product.name.toLowerCase().replace(/\s+/g, '-');
        }
      },
      beforeUpdate: (product: Product) => {
        if (!product.slug && product.name) {
          product.slug = product.name.toLowerCase().replace(/\s+/g, '-');
        }
      },
    },
  }
);

export default Product;
