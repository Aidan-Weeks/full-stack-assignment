import express from 'express';
import Favourite from './favouriteModel';
import Workout from '../workouts/workoutModel';

const router = express.Router();

router.get('/', async (req, res) => {
  const favourites = await Favourite.find({ userId: req.user._id })
    .populate('workoutId')
    .sort({ createdAt: -1 });
  res.status(200).json(favourites);
});
// Add a favourite
router.post('/', async (req, res) => {
  const { workoutId, note } = req.body;
  const userId = req.user._id;

  const workout = await Workout.findOne({ _id: workoutId, userId });
  if (!workout) {
    return res.status(404).json({ message: 'Workout not found' });
  }
  if (await Favourite.findOne({ workoutId, userId })) {
    return res.status(409).json({ message: 'Already in favourites' });
  }

  const favourite = await Favourite.create({ userId, workoutId, note });
  res.status(201).json(favourite);
});


router.put('/:id', async (req, res) => {
    const favourite = await Favourite.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id },
        { note: req.body.note },
        { returnDocument: 'after', runValidators: true }
    );
    if (!favourite) {
        return res.status(404).json({ status: 404, message: 'favourite not found' });
    }
    return res.status(200).json(favourite);
});

router.delete('/:id', async (req, res) => {
    const result = await Favourite.deleteOne({ _id: req.params.id, userId: req.user._id });
    if (result.deletedCount) {
        res.status(204).send();
    } else {
        res.status(404).json({ status: 404, message: 'Favourite not found' });
    }
});

export default router;