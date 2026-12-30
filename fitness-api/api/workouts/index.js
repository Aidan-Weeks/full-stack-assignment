import express from 'express';
import Workout from './workoutModel';
import Favourite from '../favourites/favouriteModel';

const router = express.Router();

// Get all tasks
router.get('/', async (req, res) => {
    const workouts = await Workout.find({ userId: req.user._id }).sort({ date: -1 });
    res.status(200).json(workouts);
});

router.get('/:id', async (req, res) => {
    const workout = await Workout.findOne({ _id: req.params.id, userId: req.user._id });
    if (!workout) {
        return res.status(404).json({ status: 404, message: 'Workout not found' });
    }
    return res.status(200).json(workout);
});

router.post('/', async (req, res) => {
    const workout = await Workout({ ...req.body, userId: req.user._id }).save();
    res.status(201).json(workout);
});

router.put('/:id', async (req, res) => {
    const workout = await Workout.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id },
        req.body,
        { returnDocument: 'after', runValidators: true }
    );
    if (!workout) {
        return res.status(404).json({ status: 404, message: 'Workout not found' });
    }
    return res.status(200).json(workout);
});

router.delete('/:id', async (req, res) => {
    const result = await Workout.deleteOne({ _id: req.params.id, userId: req.user._id });
    if (result.deletedCount) {
        await Favourite.deleteMany({ workoutId: req.params.id });
        res.status(204).send();
    } else {
        res.status(404).json({ status: 404, message: 'Workout not found' });
    }
});

export default router;
