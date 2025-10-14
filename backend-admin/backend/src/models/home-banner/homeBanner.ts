// models/homeBanner.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface HomeBannerAttributes {
  id: string;
  image: string;
  link?: string;
  priority?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type HomeBannerCreationAttributes = Optional<HomeBannerAttributes, 'id'>;

class HomeBanner
  extends Model<HomeBannerAttributes, HomeBannerCreationAttributes>
  implements HomeBannerAttributes
{
  public id!: string;
  public image!: string;
  public link!: string;
  public priority!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

HomeBanner.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    image: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    link: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    priority: {
      type: DataTypes.INTEGER, // ✅ fixed
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'home_banners',
    timestamps: true,
  }
);

export default HomeBanner;
