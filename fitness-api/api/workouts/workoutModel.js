import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const WorkoutSchema = new Schema({
  date: { type: Date, required: true },
  exercise: { type: String, required: true, trim: true },
  weight: { type: Number, required: true, min: 0 },
  sets: { type: Number, required: true, min: 1 },
  reps: { type: Number, required: true, min: 1 },
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

const dateValidator = (date) => {
  return date <= new Date();
};
WorkoutSchema.path('date').validate(dateValidator, 'Date cannot be in the future');

export default mongoose.model('Workout', WorkoutSchema);