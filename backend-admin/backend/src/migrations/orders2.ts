import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  // 1️⃣ Add column as nullable, without unique
  await queryInterface.addColumn('orders', 'trackingNumber', {
    type: DataTypes.STRING(6),
    allowNull: true,
  });

  // 2️⃣ Generate unique tracking numbers for existing rows
  const [orders] = await queryInterface.sequelize.query(
    `SELECT id FROM "orders"`
  );
  const used = new Set<string>();

  for (const order of orders as any[]) {
    let uniqueTracking: string;
    do {
      uniqueTracking = Math.floor(100000 + Math.random() * 900000).toString();
    } while (used.has(uniqueTracking));
    used.add(uniqueTracking);

    await queryInterface.sequelize.query(
      `UPDATE "orders" SET "trackingNumber" = :tracking WHERE id = :id`,
      { replacements: { tracking: uniqueTracking, id: order.id } }
    );
  }

  // 3️⃣ Alter to NOT NULL + UNIQUE
  await queryInterface.changeColumn('orders', 'trackingNumber', {
    type: DataTypes.STRING(6),
    allowNull: false,
    unique: true,
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.removeColumn('orders', 'trackingNumber');
}

// import { QueryInterface, DataTypes } from 'sequelize';

// export async function up(queryInterface: QueryInterface) {
//   await queryInterface.createTable('orders', {
//     id: {
//       type: DataTypes.UUID,
//       defaultValue: DataTypes.UUIDV4,
//       allowNull: false,
//       primaryKey: true,
//     },
//     userId: {
//       type: DataTypes.UUID,
//       allowNull: true, // nullable for guest checkout
//       references: {
//         model: 'users',
//         key: 'id',
//       },
//       onUpdate: 'CASCADE',
//       onDelete: 'SET NULL',
//     },
//     couponCode: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     invoice: {
//       type: DataTypes.STRING,
//       allowNull: true,
//       unique: true,
//     },
//     total: {
//       type: DataTypes.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     returnAmount: {
//       type: DataTypes.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     vat: {
//       type: DataTypes.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     subTotal: {
//       type: DataTypes.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     isPaid: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: false,
//     },
//     paidAmount: {
//       type: DataTypes.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     dueAmount: {
//       type: DataTypes.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     address: {
//       type: DataTypes.JSONB,
//       allowNull: true,
//     },
//     status: {
//       type: DataTypes.ENUM(
//         'pending',
//         'order-placed',
//         'shipped',
//         'delivered',
//         'canceled',
//         'returned'
//       ),
//       allowNull: false,
//       defaultValue: 'order-placed',
//     },
//     orderDate: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       defaultValue: DataTypes.NOW,
//     },
//     isCancelled: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: false,
//     },
//     discount: {
//       type: DataTypes.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     },
//     isDelivered: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: false,
//     },
//     note: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     courier: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     paymentMethod: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     isAgreedWithTerms: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: false,
//     },
//     trackingNumber: {
//       type: DataTypes.STRING(6),
//       allowNull: false,
//       unique: true,
//     },
//     createdAt: {
//       allowNull: false,
//       type: DataTypes.DATE,
//       defaultValue: DataTypes.NOW,
//     },
//     updatedAt: {
//       allowNull: false,
//       type: DataTypes.DATE,
//       defaultValue: DataTypes.NOW,
//     },
//   });
// }

// export async function down(queryInterface: QueryInterface) {
//   // Drop ENUM type explicitly for Postgres
//   await queryInterface.dropTable('orders');
//   await queryInterface.sequelize.query(
//     'DROP TYPE IF EXISTS "enum_orders_status";'
//   );
// }
