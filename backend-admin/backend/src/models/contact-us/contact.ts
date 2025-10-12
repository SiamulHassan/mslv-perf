// models/category.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface ContactAttributes {
  id: string;
  contactText: string;
  shopAddress: string;
  mobile: string;
  email: string;
  website: string;
  socialMedia: string;
  serviceHours: string;
  createdAt?: Date;
  updatedAt?: Date;
}

type ContactCreationAttributes = Optional<ContactAttributes, 'id'>;

class Contact
  extends Model<ContactAttributes, ContactCreationAttributes>
  implements ContactAttributes
{
  public id!: string;
  public contactText!: string;
  public shopAddress!: string;
  public mobile!: string;
  public email!: string;
  public website!: string;
  public socialMedia!: string;
  public serviceHours!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Contact.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    contactText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    shopAddress: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    mobile: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    email: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    website: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    socialMedia: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    serviceHours: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'contact_contents',
    timestamps: true,
  }
);

export default Contact;
