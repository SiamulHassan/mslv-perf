// import { Umzug, SequelizeStorage } from 'umzug';
// import sequelize from '../config/database.js';
// import { pathToFileURL } from 'url'; // ⬅️ add this

// export const umzug = new Umzug({
//   migrations: {
//     glob: 'dist/migrations/*.js',
//     resolve: ({ name, path, context }) => {
//       return {
//         name,
//         up: async () => (await import(pathToFileURL(path!).href)).up(context), // ⬅️ fix
//         down: async () =>
//           (await import(pathToFileURL(path!).href)).down(context),
//       };
//     },
//   },
//   context: sequelize.getQueryInterface(),
//   storage: new SequelizeStorage({ sequelize }),
//   logger: console,
// });
import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from '../config/database.js';
import { pathToFileURL } from 'url';

export const umzug = new Umzug({
  migrations: {
    glob: 'dist/migrations/*.js',
    resolve: ({ name, path }) => {
      return {
        name,
        up: async () => {
          const migration = await import(pathToFileURL(path!).href);
          // Pass live QueryInterface directly
          return migration.up(sequelize.getQueryInterface());
        },
        down: async () => {
          const migration = await import(pathToFileURL(path!).href);
          return migration.down(sequelize.getQueryInterface());
        },
      };
    },
  },
  // remove context entirely
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});
