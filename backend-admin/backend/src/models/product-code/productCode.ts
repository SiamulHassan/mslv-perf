import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface ProductCodeAttributes {
  id: string;
  code: string; // 6 digit alphanumeric
  isUsed: boolean; // To track if this code has been assigned
  createdAt?: Date;
  updatedAt?: Date;
}

type ProductCodeCreationAttributes = Optional<
  ProductCodeAttributes,
  'id' | 'isUsed'
>;

class ProductCode
  extends Model<ProductCodeAttributes, ProductCodeCreationAttributes>
  implements ProductCodeAttributes
{
  public id!: string;
  public code!: string;
  public isUsed!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Function to generate 6-character alphanumeric code
const generateCode = (): string => {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

ProductCode.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING(6),
      unique: true,
      allowNull: false,
    },
    isUsed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'product_codes',
    timestamps: true,
    hooks: {
      beforeValidate: async (codeInstance) => {
        if (!codeInstance.code) {
          let unique = false;
          let code = '';
          while (!unique) {
            code = generateCode();
            const existing = await ProductCode.findOne({ where: { code } });
            if (!existing) unique = true;
          }
          codeInstance.code = code;
        }
      },
    },
  }
);

export default ProductCode;
