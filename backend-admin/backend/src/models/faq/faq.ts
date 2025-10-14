// src/models/counter.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface FaqAttributes {
  id: string;
  faq: string;
}

type FaqCreationAttributes = Optional<FaqAttributes, 'id'>;

class Faq
  extends Model<FaqAttributes, FaqCreationAttributes>
  implements FaqAttributes
{
  public id!: string;
  public faq!: string;
}

Faq.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    faq: { type: DataTypes.TEXT },
  },
  {
    sequelize,
    tableName: 'faqs',
    timestamps: false,
  }
);

export default Faq;
