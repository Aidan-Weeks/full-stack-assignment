import mongoose from 'mongoose';

const SensorDataSchema = new mongoose.Schema({
  deviceId: { type: String, required: true },
  time: { type: Date, required: true },
  sampleCount: Number,
  avgAccel: { x: Number, y: Number, z: Number },
  avgGyro: { x: Number, y: Number, z: Number },
  maxAccel: Number,
  moving: Boolean,
});

export default mongoose.model('SensorData', SensorDataSchema);