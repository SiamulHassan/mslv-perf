// src/models/AdminRole.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface AdminRoleAttributes {
  id: string; // UUID
  name: string;
  description?: string | null;
  logo?: string | null;
  permissions: string[];
  isActive: boolean;
  image?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

type AdminRoleCreationAttributes = Optional<
  AdminRoleAttributes,
  'id' | 'description' | 'logo' | 'image' | 'createdAt' | 'updatedAt'
>;

class AdminRole
  extends Model<AdminRoleAttributes, AdminRoleCreationAttributes>
  implements AdminRoleAttributes {
  public id!: string;
  public name!: string;
  public description?: string | null;
  public logo?: string | null;
  public permissions!: string[];
  public isActive!: boolean;
  public image?: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AdminRole.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.STRING },
    logo: { type: DataTypes.STRING },
    permissions: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true, allowNull: false },
    image: { type: DataTypes.STRING },
  },
  {
    sequelize,
    modelName: 'AdminRole',
    tableName: 'admin_roles',
    timestamps: true,
  }
);

export default AdminRole;
