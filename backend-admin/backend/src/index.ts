import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import sequelize from './config/database.js';
import routes from './routes/index.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
// app.use(cors({ origin: 'http://localhost:3000' })); // Adjust for production
app.use(express.json());

// Sync models (use migrations in prod instead)
if (process.env.NODE_ENV === 'development') {
  // console.log('node env::::::::', process.env.NODE_ENV);
  sequelize.sync({ alter: true }).then(() => console.log('Models synced'));
}

app.use('/api', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
