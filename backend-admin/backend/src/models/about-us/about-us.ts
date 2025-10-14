// models/category.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface AboutUsAttributes {
  id: string;
  aboutUsText: string;
  cardTextOne: string;
  cardTextTwo: string;
  cardTextThree: string;
  cardTextFour: string;
  cardTextFive: string;
  createdAt?: Date;
  updatedAt?: Date;
}

type AboutUsCreationAttributes = Optional<AboutUsAttributes, 'id'>;

class AboutUs
  extends Model<AboutUsAttributes, AboutUsCreationAttributes>
  implements AboutUsAttributes
{
  public id!: string;
  public aboutUsText!: string;
  public cardTextOne!: string;
  public cardTextTwo!: string;
  public cardTextThree!: string;
  public cardTextFour!: string;
  public cardTextFive!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AboutUs.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    aboutUsText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    cardTextOne: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    cardTextTwo: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    cardTextThree: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    cardTextFour: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    cardTextFive: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'aboutContents',
    timestamps: true,
  }
);

export default AboutUs;
