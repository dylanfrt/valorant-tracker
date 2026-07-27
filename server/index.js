import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import statsRouter from './routes/stats.js';

const app = express();
const port = process.env.PORT || 3001;

if (!process.env.RIOT_API_KEY) {
  console.warn('Warning: RIOT_API_KEY is not set. Copy .env.example to .env and set it before querying real data.');
}

app.use(helmet());
app.use(cors());
app.use(rateLimit({ windowMs: 60_000, max: 30 }));

app.use('/api', statsRouter);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
