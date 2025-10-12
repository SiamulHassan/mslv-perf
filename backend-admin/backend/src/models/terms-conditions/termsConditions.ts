// models/termsConditions.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface TermsConditionsAttributes {
  id: string;
  termsConditionsText: string;
  welcomeText: string;
  ourPolicy: string[];
  pricingPolicy: string[];
  deliveryPolicy: string[];
  shippingPolicy: string[];
  colorDesignVariation: string;
  disclaimer: string;
  termsOfUse: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

type TermsConditionsCreationAttributes = Optional<
  TermsConditionsAttributes,
  'id'
>;

class TermsConditions
  extends Model<TermsConditionsAttributes, TermsConditionsCreationAttributes>
  implements TermsConditionsAttributes {
  public id!: string;
  public termsConditionsText!: string;
  public welcomeText!: string;
  public ourPolicy!: string[];
  public pricingPolicy!: string[];
  public deliveryPolicy!: string[];
  public shippingPolicy!: string[];
  public colorDesignVariation!: string;
  public disclaimer!: string;
  public termsOfUse!: string[];

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

TermsConditions.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    termsConditionsText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    welcomeText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    ourPolicy: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
      defaultValue: [],
    },
    pricingPolicy: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
    deliveryPolicy: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
    shippingPolicy: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
    colorDesignVariation: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    disclaimer: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    termsOfUse: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'terms_conditions',
    timestamps: true,
  }
);

export default TermsConditions;
