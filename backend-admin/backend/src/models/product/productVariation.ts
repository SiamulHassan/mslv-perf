import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface ProductVariationAttributes {
  id: string;
  productId: string;
  name: string;
  description?: string;
  regularPrice: number;
  sellPrice: number;
  images?: string[];
  size?: string;
  color?: string;
  producStock: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type ProductVariationCreationAttributes = Optional<
  ProductVariationAttributes,
  'id' | 'description' | 'images' | 'size' | 'color' | 'createdAt' | 'updatedAt'
>;

class ProductVariation
  extends Model<ProductVariationAttributes, ProductVariationCreationAttributes>
  implements ProductVariationAttributes
{
  public id!: string;
  public productId!: string;
  public name!: string;
  public description?: string;
  public regularPrice!: number;
  public sellPrice!: number;
  public images?: string[];
  public size?: string;
  public color?: string;
  public producStock!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProductVariation.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    description: DataTypes.TEXT,
    regularPrice: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
    sellPrice: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
    images: DataTypes.ARRAY(DataTypes.STRING),
    size: DataTypes.STRING,
    color: DataTypes.STRING,
    producStock: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  {
    sequelize,
    tableName: 'product_variations',
    timestamps: true,
  }
);

export default ProductVariation;
