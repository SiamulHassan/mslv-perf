import sequelize from '../config/database.js';

const modelColumns = [
  'id',
  'name',
  'description',
  'code',
  'discountType',
  'discountValue',
  'minOrderValue',
  'validFrom',
  'validTill',
  'maxUse',
  'isActive',
  'categoryId',
  'userId',
  'createdAt',
  'updatedAt',
];

async function checkMissingColumns() {
  const [results] = await sequelize.query(
    `SELECT column_name FROM information_schema.columns 
     WHERE table_name = 'coupons' AND table_schema = 'public';`
  );

  const existingColumns = results.map((r: any) => r.column_name);
  const missing = modelColumns.filter((col) => !existingColumns.includes(col));

  console.log('Missing columns:', missing);
  return missing;
}

checkMissingColumns().then(() => sequelize.close());
