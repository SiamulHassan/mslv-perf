import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  // 1️⃣ Create the collections table
  await queryInterface.createTable('Collections', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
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

  // 2️⃣ Create the junction table for many-to-many relation
  await queryInterface.createTable('ProductCollections', {
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'products', // name of the products table
        key: 'id',
      },
      onDelete: 'CASCADE',
      primaryKey: true,
    },
    collectionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Collections', // name of the collections table
        key: 'id',
      },
      onDelete: 'CASCADE',
      primaryKey: true,
    },
    // optional timestamps if you want to track when the relation was added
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
  await queryInterface.dropTable('ProductCollections');
  await queryInterface.dropTable('Collections');
}
