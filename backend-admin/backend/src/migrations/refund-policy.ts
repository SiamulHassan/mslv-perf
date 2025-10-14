// migrations/xxxx-create-refund-policy.ts
import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable('refund_policy', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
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
  await queryInterface.dropTable('refund_policy');
}
