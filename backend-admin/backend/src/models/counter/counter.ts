// src/models/counter.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface CounterAttributes {
  id: string;
  sequenceValue: number;
  slug: string;
}

type CounterCreationAttributes = Optional<CounterAttributes, 'id'>;

class Counter
  extends Model<CounterAttributes, CounterCreationAttributes>
  implements CounterAttributes
{
  public id!: string;
  public sequenceValue!: number;
  public slug!: string;
}

Counter.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    sequenceValue: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  },
  {
    sequelize,
    tableName: 'counters',
    timestamps: false,
  }
);

export default Counter;
