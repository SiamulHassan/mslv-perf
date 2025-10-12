// src/models/coupon.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

export interface CouponAttributes {
  id: string;
  name: string;
  description?: string;
  code: string;
  discountType: 'fixed' | 'percentage'; // ✅ NEW
  discountValue: number; // ✅ NEW (flat value or %)
  // maxAmount?: number; // ✅ max discount cap for percentage
  minOrderValue: number;
  validFrom: Date;
  validTill: Date;
  maxUse: number;
  isActive: boolean;
  categoryId?: string | null; // ✅ NEW (null = global)
  userId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

type CouponCreationAttributes = Optional<
  CouponAttributes,
  | 'id'
  | 'description'
  | 'userId'
  | 'createdAt'
  | 'updatedAt'
  | 'categoryId'
  // | 'maxAmount'
>;

class Coupon
  extends Model<CouponAttributes, CouponCreationAttributes>
  implements CouponAttributes
{
  public id!: string;
  public name!: string;
  public description?: string;
  public code!: string;
  public discountType!: 'fixed' | 'percentage';
  public discountValue!: number;
  // public maxAmount?: number;
  public minOrderValue!: number;
  public validFrom!: Date;
  public validTill!: Date;
  public maxUse!: number;
  public isActive!: boolean;
  public categoryId?: string | null;
  public userId?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Coupon.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    description: DataTypes.TEXT,
    code: { type: DataTypes.STRING, allowNull: false, unique: true },
    discountType: {
      type: DataTypes.ENUM('fixed', 'percentage'),
      allowNull: false,
    },
    discountValue: { type: DataTypes.FLOAT, allowNull: false },
    // maxAmount: { type: DataTypes.FLOAT, allowNull: true }, // optional cap
    minOrderValue: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
    validFrom: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    validTill: { type: DataTypes.DATE, allowNull: false },
    maxUse: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 999 },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    categoryId: { type: DataTypes.UUID, allowNull: true }, // ✅ link to Category
    userId: { type: DataTypes.UUID, allowNull: true },
  },
  {
    sequelize,
    tableName: 'coupons',
    timestamps: true,
  }
);

export default Coupon;
