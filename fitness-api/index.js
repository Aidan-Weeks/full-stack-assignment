import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import './db';
import workoutsRouter from './api/workouts';
import sensorDataRouter from './api/sensorData';

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api/workouts', workoutsRouter);
app.use('/api/sensor-data', sensorDataRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});