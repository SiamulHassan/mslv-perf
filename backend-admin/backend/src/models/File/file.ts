// src/models/file/file.model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface FileAttributes {
  id: string;
  name?: string;
  description?: string;
  fileType?: 'image' | 'document' | 'video';
  isActive: boolean;
  url: string;
  folder: string;
  key: string;
  type: string;
  bucket?: string;
  size?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type FileCreationAttributes = Optional<
  FileAttributes,
  'id' | 'name' | 'description' | 'fileType' | 'isActive' | 'bucket' | 'size'
>;

class File
  extends Model<FileAttributes, FileCreationAttributes>
  implements FileAttributes
{
  public id!: string;
  public name?: string;
  public description?: string;
  public fileType?: 'image' | 'document' | 'video';
  public isActive!: boolean;
  public url!: string;
  public folder!: string;
  public key!: string;
  public type!: string;
  public bucket?: string;
  public size?: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

File.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    fileType: {
      type: DataTypes.ENUM('image', 'document', 'video'),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    folder: {
      type: DataTypes.STRING,
      defaultValue: 'default',
      allowNull: false,
    },
    key: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bucket: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'files',
    timestamps: true,
  }
);

export default File;
