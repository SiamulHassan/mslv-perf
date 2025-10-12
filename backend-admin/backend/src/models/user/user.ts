// src/models/User.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Role from '../role/role.js';

interface UserAttributes {
  id: string;
  name: string;
  username?: string | null;
  email: string;
  phone?: string | null;
  roleId?: string; // FK to roles.id
  isActive: boolean;
  isDeleted: boolean;
  address?: string | null;
  password?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

type UserCreationAttributes = Optional<
  UserAttributes,
  | 'id'
  | 'username'
  | 'phone'
  | 'isActive'
  | 'isDeleted'
  | 'password'
  | 'createdAt'
  | 'updatedAt'
  | 'roleId'
  | 'address'
>;

class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: string;
  public name!: string;
  public username?: string | null;
  public email!: string;
  public phone?: string | null;
  public roleId!: string;
  public isActive!: boolean;
  public isDeleted!: boolean;
  public password?: string | null;
  public address?: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // instance methods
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

User.init(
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
    roleId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'roles', key: 'id' },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    address: { type: DataTypes.TEXT },
    password: { type: DataTypes.STRING },
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
  }
);

// Hook: Assign default role if none is provided
User.beforeCreate(async (user) => {
  if (!user.roleId) {
    const customerRole = await Role.findOne({ where: { name: 'customer' } });
    if (!customerRole) {
      throw new Error(
        'Default role "customer" not found. Please seed the roles table.'
      );
    }
    user.roleId = customerRole.id;
    if (!customerRole) {
      throw new Error(
        'Default role "customer" not found. Please seed the roles table.'
      );
    }
    user.roleId = customerRole.id;
  }
});

export default User;
