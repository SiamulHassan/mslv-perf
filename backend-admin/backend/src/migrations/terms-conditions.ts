// migrations/xxxx-create-terms-conditions.ts
import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable('terms_conditions', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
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
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable('terms_conditions');
}
