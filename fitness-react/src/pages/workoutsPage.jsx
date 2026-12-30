import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getWorkouts, addWorkout as addWorkoutApi, updateWorkout as updateWorkoutApi, deleteWorkout as deleteWorkoutApi } from '../api/workouts-api';
import Workout from '../components/workout';
import WorkoutForm from '../components/WorkoutForm';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Alert from '@mui/material/Alert';

function WorkoutsPage() {
  const [error, setError] = useState('');
    const queryClient = useQueryClient();

    const { data: workouts = [], error: loadError, isPending } = useQuery({
    queryKey: ['workouts'],
    queryFn: getWorkouts,
    });

    const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['workouts'] });
    queryClient.invalidateQueries({ queryKey: ['workout'] });
    queryClient.invalidateQueries({ queryKey: ['favourites'] });
    };


 const addWorkout = (workout) => {
  addWorkoutApi(workout).then(refresh).catch((err) => setError(err.message));
};

const updateWorkout = (update) => {
  updateWorkoutApi(update).then(refresh).catch((err) => setError(err.message));
};

const deleteWorkout = (id) => {
  deleteWorkoutApi(id).then(refresh).catch((err) => setError(err.message));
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
      {loadError && <Alert severity="error" sx={{ mb: 2 }}>{loadError.message}</Alert>}
      {isPending && <Typography>Loading...</Typography>}

      <Paper sx={{ p: 2, mb: 3 }}>
        <WorkoutForm onSubmit={addWorkout} />
      </Paper>

       {!isPending && !loadError && workouts.length === 0 && (
        <Typography color="text.secondary">No workouts yet. Add your first one above.</Typography>
      )}

      {workouts.map((w) => (
        <Workout key={w._id} workout={w} onUpdate={updateWorkout} onDelete={deleteWorkout} />
      ))}
    </Container>
  );
}

export default WorkoutsPage;