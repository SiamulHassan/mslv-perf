import { umzug } from './umzug.js';
(async () => {
  try {
    await umzug.up();
    console.log('✅ All migrations performed successfully');
  } catch (err) {
    console.error('❌ Migration failed', err);
    process.exit(1);
  }
})();
