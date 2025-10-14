
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database.js';

interface PrivacyPolicyAttributes {
  id: string;
  privacyPolicyText: string;
  storeInfoLabel: string;
  storeInfo1: string;
  storeInfo2: string;
  storeInfo3: string;
  storeInfo4: string;
  storeInfo5: string;
  securityInfo: string;

  createdAt?: Date;
  updatedAt?: Date;
}

type PrivacyPolicyCreationAttributes = Optional<PrivacyPolicyAttributes, 'id'>;

class PrivacyPolicy
  extends Model<PrivacyPolicyAttributes, PrivacyPolicyCreationAttributes>
  implements PrivacyPolicyAttributes
{
  public id!: string;
  public privacyPolicyText!: string;
  public storeInfoLabel!: string;
  public storeInfo1!: string;
  public storeInfo2!: string;
  public storeInfo3!: string;
  public storeInfo4!: string;
  public storeInfo5!: string;
  public securityInfo!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

PrivacyPolicy.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    privacyPolicyText: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    storeInfoLabel: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    storeInfo1: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    storeInfo2: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    storeInfo3: {
      type:  DataTypes.TEXT,
      allowNull: true,
    },
    storeInfo4: {
      type:  DataTypes.TEXT,
      allowNull: true,
    },
    storeInfo5: {
      type:  DataTypes.TEXT,
      allowNull: true,
    },
    securityInfo: {
      type:  DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'privacy_policy',
    timestamps: true,
  }
);

export default PrivacyPolicy;
