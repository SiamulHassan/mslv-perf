// models/category.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface BannerAttributes {
  id: string;
  images: string[];
  link?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

type BannerCreationAttributes = Optional<BannerAttributes, 'id'>;

class Banner
  extends Model<BannerAttributes, BannerCreationAttributes>
  implements BannerAttributes
{
  public id!: string;
  public images!: string[];
  public link!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Banner.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    images: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
    },
    link: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'banners',
    timestamps: true,
  }
);

export default Banner;
