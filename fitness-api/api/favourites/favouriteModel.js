import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const FavouriteSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, immutable: true },
  workoutId: { type: Schema.Types.ObjectId, ref: 'Workout', required: true, immutable: true },
  note: { type: String, trim: true, maxlength: 200, default: '' },
}, { timestamps: true });

// The same user can't favourite a workout twice
FavouriteSchema.index({ userId: 1, workoutId: 1 }, { unique: true });

export default mongoose.model('Favourite', FavouriteSchema);