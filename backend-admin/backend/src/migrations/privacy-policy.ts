// migrations/20251006-create-privacy-policy.ts
import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable('privacy_policy', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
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
      type: DataTypes.TEXT,
      allowNull: true,
    },
    storeInfo4: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    storeInfo5: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    securityInfo: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable('privacy_policy');
}
