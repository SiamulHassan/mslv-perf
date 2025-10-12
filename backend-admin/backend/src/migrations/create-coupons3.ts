// migrations/xxxx-add-discount-columns-to-coupons.ts
import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  // Add discountType column
  await queryInterface.addColumn('coupons', 'discountType', {
    type: DataTypes.ENUM('fixed', 'percentage'),
    allowNull: false,
    defaultValue: 'fixed', // temporary default for existing rows
  });

  // Add discountValue column
  await queryInterface.addColumn('coupons', 'discountValue', {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0, // temporary default for existing rows
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.removeColumn('coupons', 'discountType');
  await queryInterface.removeColumn('coupons', 'discountValue');

  // Drop ENUM type for Postgres
  await queryInterface.sequelize.query(
    'DROP TYPE IF EXISTS "enum_coupons_discountType";'
  );
}
