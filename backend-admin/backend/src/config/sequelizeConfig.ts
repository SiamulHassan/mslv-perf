import { Dialect } from 'sequelize';
import * as dotenv from 'dotenv';

dotenv.config({
  path:
    process.env.NODE_ENV === 'production'
      ? '.env.production'
      : '.env.development',
});
console.log('Env vars:', process.env);

const config = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
  },
};

export default config; // ESM export

// import { Dialect } from 'sequelize';
// import * as dotenv from 'dotenv';

// dotenv.config({
//   path:
//     process.env.NODE_ENV === 'production'
//       ? '.env.production'
//       : '.env.development',
// });
// // console.log('Env vars:', process.env);

// module.exports = {
//   development: {
//     username: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME, // Updated to match psql
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
//     dialect: 'postgres', // Explicitly set as string
//     logging: process.env.NODE_ENV === 'development' ? console.log : false,
//   },
//   // production: { ... } // Uncomment and configure if needed later
// };
