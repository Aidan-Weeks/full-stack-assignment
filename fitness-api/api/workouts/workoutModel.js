import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const WorkoutSchema = new Schema({
  date: Date,
  exercise: String,
  weight: Number,
  sets: Number,
  reps: Number,
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

export default mongoose.model('Workout', WorkoutSchema);