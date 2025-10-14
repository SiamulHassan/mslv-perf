// src/models/Admin.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { AdminRole } from './index.js';

export type AdminType = {
  id: string; // UUID
  name: string;
  username?: string | null;
  email: string;
  phone?: string | null;
  isActive: boolean;
  isDeleted: boolean;
  password?: string | null;
  github?: string | null;
  preferences?: any | null;
  roleId: string; // UUID FK
  createdAt?: Date;
  updatedAt?: Date;
};

type AdminCreationAttributes = Optional<
  AdminType,
  | 'id'
  | 'username'
  | 'phone'
  | 'isActive'
  | 'isDeleted'
  | 'password'
  | 'github'
  | 'preferences'
  | 'createdAt'
  | 'updatedAt'
>;

class Admin
  extends Model<AdminType, AdminCreationAttributes>
  implements AdminType {
  public id!: string;
  public name!: string;
  public username?: string | null;
  public email!: string;
  public phone?: string | null;
  public isActive!: boolean;
  public isDeleted!: boolean;
  public password?: string | null;
  public github?: string | null;
  public preferences?: any | null;
  public roleId!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  public async checkPassword(candidate: string): Promise<boolean> {
    if (!this.password) return false;
    return bcrypt.compare(candidate, this.password);
  }

  public generateAuthToken(): string {
    const payload = {
      id: this.id,
      name: this.name,
      email: this.email,
      roleId: this.roleId,
      phone: this.phone,
    };
    const secret = process.env.JWT_PRIVATE_KEY || 'fallback_key_12345_924542';
    return jwt.sign(payload, secret);
  }
}

Admin.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    username: { type: DataTypes.STRING },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    phone: { type: DataTypes.STRING },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true, allowNull: false },
    isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false, allowNull: false },
    password: { type: DataTypes.STRING },
    github: { type: DataTypes.STRING },
    preferences: { type: DataTypes.JSONB },
    roleId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'admin_roles', key: 'id' },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
  },
  {
    sequelize,
    modelName: 'Admin',
    tableName: 'admins',
    timestamps: true,
    hooks: {
      beforeCreate: async (admin: Admin) => {
        if (admin.password) {
          const salt = await bcrypt.genSalt(10);
          admin.password = await bcrypt.hash(admin.password, salt);
        }
      },
      beforeUpdate: async (admin: Admin) => {
        if ((admin as any).changed && (admin as any).changed('password')) {
          if (admin.password) {
            const salt = await bcrypt.genSalt(10);
            admin.password = await bcrypt.hash(admin.password, salt);
          }
        }
      },
    },
  }
);

export default Admin;
