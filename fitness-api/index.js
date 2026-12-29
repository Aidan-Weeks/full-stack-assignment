import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import './db';
import workoutsRouter from './api/workouts';
import sensorDataRouter from './api/sensorData';
import usersRouter from './api/users';
import usersRouter from './api/users';
import authenticate from './authenticate';

dotenv.config();

const errHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  res.status(500).json({ message: 'Something went wrong' });
};

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api/users', usersRouter);
app.use('/api/workouts', workoutsRouter);
app.use('/api/sensor-data', sensorDataRouter);

app.use('/api/users', usersRouter);
app.use('/api/workouts', authenticate, workoutsRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});