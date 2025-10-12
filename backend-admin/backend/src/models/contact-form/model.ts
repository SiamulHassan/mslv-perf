// models/category.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface ContactFormAttributes {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt?: Date;
  updatedAt?: Date;
}

type ContactFormCreationAttributes = Optional<ContactFormAttributes, 'id'>;

class ContactForm
  extends Model<ContactFormAttributes, ContactFormCreationAttributes>
  implements ContactFormAttributes
{
  public id!: string;
  public name!: string;
  public phone!: string;
  public email!: string;
  public message!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ContactForm.init(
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
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'contact_form',
    timestamps: true,
  }
);

export default ContactForm;
