// models/category.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface CategoryAttributes {
  id: string;
  name: string;
  image?: string;
  imageIcon?: string;
  description?: string;
  slug?: string;
  parentId?: string | null;
  tags?: string[];
  isActive: boolean;
  isTopCategory: boolean;
  priority: number;
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

type CategoryCreationAttributes = Optional<
  CategoryAttributes,
  'id' | 'slug' | 'isActive' | 'isTopCategory' | 'priority' | 'isDeleted'
>;

class Category
  extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes
{
  public id!: string;
  public name!: string;
  public image?: string;
  public imageIcon?: string;
  public description?: string;
  public slug?: string;
  public parentId?: string | null;
  public tags?: string[];
  public isActive!: boolean;
  public isTopCategory!: boolean;
  public priority!: number;
  public isDeleted!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Category.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    image: DataTypes.STRING,
    imageIcon: DataTypes.STRING,
    description: DataTypes.TEXT,
    slug: {
      type: DataTypes.STRING,
      unique: true,
    },
    parentId: DataTypes.UUID,
    tags: DataTypes.ARRAY(DataTypes.STRING),
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    isTopCategory: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    priority: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'categories',
    timestamps: true,
    hooks: {
      beforeCreate: (category: Category) => {
        if (!category.slug && category.name) {
          category.slug = category.name.toLowerCase().replace(/\s+/g, '-');
        }
      },
      beforeUpdate: (category: Category) => {
        if (!category.slug && category.name) {
          category.slug = category.name.toLowerCase().replace(/\s+/g, '-');
        }
      },
    },
  }
);

export default Category;
