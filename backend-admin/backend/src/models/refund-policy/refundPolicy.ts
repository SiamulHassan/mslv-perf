// models/refundPolicy.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface RefundPolicyAttributes {
  id: string;
  refundPolicyText: string;
  cardTextOne: string;
  cardTextTwo: string;
  cardTextThree: string;
  exchangeCondition: string[];
  refundPolicy: string[];
  howToExchange: string[];
  note: string[];
  notEligible: string[];

  createdAt?: Date;
  updatedAt?: Date;
}

type RefundPolicyCreationAttributes = Optional<RefundPolicyAttributes, 'id'>;

class RefundPolicy
  extends Model<RefundPolicyAttributes, RefundPolicyCreationAttributes>
  implements RefundPolicyAttributes
{
  public id!: string;
  public refundPolicyText!: string;
  public cardTextOne!: string;
  public cardTextTwo!: string;
  public cardTextThree!: string;
  public exchangeCondition!: string[];
  public refundPolicy!: string[];
  public howToExchange!: string[];
  public note!: string[];
  public notEligible!: string[];

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

RefundPolicy.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    refundPolicyText: {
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
    exchangeCondition: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
    refundPolicy: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
    howToExchange: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
    note: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
    notEligible: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'refund_policy',
    timestamps: true,
  }
);

export default RefundPolicy;
