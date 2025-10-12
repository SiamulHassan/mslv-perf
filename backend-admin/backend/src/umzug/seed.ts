// src/umzug/seed.ts
import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from '../config/database.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seeder = new Umzug({
  migrations: {
    glob: path.join(__dirname, '../seeds/*.js'),
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({
    sequelize,
    modelName: 'SequelizeDataSeed',
  }),
  logger: console,
});

const run = async () => {
  const arg = process.argv[2]; // e.g., "category"

  if (arg) {
    // Run only specific seed containing the keyword
    const pending = await seeder.pending();
    const match = pending.find((m) => m.name.includes(arg));
    if (match) {
      await seeder.up({ migrations: [match.name] });
      console.log(`✅ Ran specific seed: ${match.name}`);
    } else {
      console.log(`⚠️ No matching pending seed found for: ${arg}`);
    }
  } else {
    // Run all seeds
    await seeder.up();
    console.log('✅ Ran all seeds');
  }
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
