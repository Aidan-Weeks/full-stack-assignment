import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { Alert, Box, Button, Card, CardActions, CardContent, Container, Stack, Typography } from '@mui/material';
import { getWorkoutById } from '../api/workouts-api';

const workoutDetailsPage = () => {
  const { id } = useParams();
  const [workout, setWorkout] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getWorkoutById(id)
      .then((data) => setWorkout(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!workout) return <Typography>Loading...</Typography>;

   return (
  <Container maxWidth="sm" sx={{ py: 4 }}>
    <Card>
    <CardContent>
  <Typography variant="h4" component="h1" sx={{ mb: 0.5, fontWeight: 700 }}>
    {workout.exercise}
  </Typography>
  <Typography sx={{ color: 'text.secondary', mb: 3 }}>
    {new Date(workout.date).toLocaleDateString('en-IE', { day: 'numeric', month: 'long', year: 'numeric' })}
  </Typography>

  <Stack direction="row" spacing={4} sx={{ mb: 3 }}>
    <Box>
      <Typography variant="overline">Weight</Typography>
      <Typography variant="h6">{workout.weight} kg</Typography>
    </Box>
    <Box>
      <Typography variant="overline">Sets</Typography>
      <Typography variant="h6">{workout.sets}</Typography>
    </Box>
    <Box>
      <Typography variant="overline">Reps</Typography>
      <Typography variant="h6">{workout.reps}</Typography>
    </Box>
  </Stack>

  <Typography variant="overline">Total volume</Typography>
  <Typography variant="h4" sx={{ color: 'secondary.ordinary', fontWeight: 700 }}>
    {workout.weight * workout.sets * workout.reps} kg
  </Typography>
</CardContent>
      <CardActions>
      <Button component={Link} to="/workouts" sx={{ mt: 2 }}>Back to workouts</Button>
      </CardActions>
      </Card>
    </Container>
  );
};

export default workoutDetailsPage;