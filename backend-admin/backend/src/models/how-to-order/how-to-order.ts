// models/howToOrder.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface HowToOrderAttributes {
  id: string;
  videoUrl?: string; // youtube url
  iframeUrl?: string; // iframe src url
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

type HowToOrderCreationAttributes = Optional<
  HowToOrderAttributes,
  'id' | 'videoUrl' | 'iframeUrl'
>;

class HowToOrder
  extends Model<HowToOrderAttributes, HowToOrderCreationAttributes>
  implements HowToOrderAttributes
{
  public id!: string;
  public videoUrl?: string;
  public iframeUrl?: string;
  public content!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

HowToOrder.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    videoUrl: {
      type: DataTypes.TEXT,
      allowNull: true, // allow null because optional
    },
    iframeUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'how_to_order',
    timestamps: true,
  }
);

export default HowToOrder;
