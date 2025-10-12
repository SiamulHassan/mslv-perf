import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config({
  path:
    process.env.NODE_ENV === 'production'
      ? '.env.production'
      : '.env.development',
});

let sequelize: Sequelize;

if (process.env.NODE_ENV === 'production') {
  sequelize = new Sequelize(process.env.DATABASE_URL as string, {
    dialect: 'postgres',
    protocol: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USER!,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      dialect: 'postgres',
      logging: console.log,
    }
  );
}

sequelize
  .authenticate()
  .then(() => console.log('✅ DB connected'))
  .catch((err) => console.error('❌ DB error:', err));

export default sequelize;

// import { Sequelize } from 'sequelize';
// import dotenv from 'dotenv';

// dotenv.config({
//   path:
//     process.env.NODE_ENV === 'production'
//       ? '.env.production'
//       : '.env.development',
// });

// const sequelize = new Sequelize(
//   process.env.DB_NAME!,
//   process.env.DB_USER!,
//   process.env.DB_PASSWORD,
//   {
//     host: process.env.DB_HOST,
//     port: Number(process.env.DB_PORT),
//     dialect: 'postgres',
//     logging: process.env.NODE_ENV === 'development' ? console.log : false, // Log queries in dev
//     pool: {
//       max: 10, // Production-ready: Connection pool for efficiency
//       min: 0,
//       acquire: 30000,
//       idle: 10000,
//     },
//   }
// );
// sequelize
//   .authenticate()
//   .then(() => console.log('DB connected'))
//   .catch((err) => console.error('DB error:', err));
// export default sequelize;
