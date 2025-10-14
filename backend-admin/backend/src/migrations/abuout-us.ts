// migrations/xxxx-create-about-contents.ts
import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable('aboutContents', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    aboutUsText: {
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
    cardTextFour: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    cardTextFive: {
      type: DataTypes.TEXT,
      allowNull: false,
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
  await queryInterface.dropTable('aboutContents');
}
