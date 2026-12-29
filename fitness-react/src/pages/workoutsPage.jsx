import { useState, useEffect } from 'react';
import { getWorkouts, addWorkout as addWorkoutApi, updateWorkout as updateWorkoutApi, deleteWorkout as deleteWorkoutApi } from '../api/workouts-api';
import Workout from '../components/workout';
import WorkoutForm from '../components/WorkoutForm';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Alert from '@mui/material/Alert';

function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getWorkouts()
      .then((list) => setWorkouts(list))
      .catch((err) => setError(err.message));
  }, []);

  const addWorkout = (workout) => {
    addWorkoutApi(workout)
      .then((saved) => setWorkouts((prev) => [...prev, saved]))
      .catch((err) => setError(err.message));
  };

  const updateWorkout = (update) => {
    updateWorkoutApi(update)
      .then((saved) => setWorkouts((prev) => prev.map((workout) => (workout._id === saved._id ? saved : workout))))
      .catch((err) => setError(err.message));
  };

  const deleteWorkout = (id) => {
    deleteWorkoutApi(id)
      .then(() => setWorkouts((prev) => prev.filter((workout) => workout._id !== id)))
      .catch((err) => setError(err.message));
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" sx={{ mb: 3, fontWeight: 700 }}>
        My Workouts
      </Typography>

      {error && (
        <Alert severity="error" onClose={() => setError('')} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 2, mb: 3 }}>
        <WorkoutForm onSubmit={addWorkout} />
      </Paper>

      {workouts.length === 0 && (
        <Typography color="text.secondary">No workouts yet. Add your first one above.</Typography>
      )}

      {workouts.map((w) => (
        <Workout key={w._id} workout={w} onUpdate={updateWorkout} onDelete={deleteWorkout} />
      ))}
    </Container>
  );
}

export default WorkoutsPage;