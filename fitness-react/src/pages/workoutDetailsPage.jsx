import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { Alert, Button, Card, CardActions, CardContent, Container, Typography } from '@mui/material';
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
      <Typography variant="h3" component="h1" sx={{ mb: 3, fontWeight: 700 }}>
        {workout.exercise}
      </Typography>
      <Typography color="text.secondary">{workout.date.slice(0, 10)}</Typography>
      <Typography>{workout.weight} kg · {workout.sets} × {workout.reps}</Typography>
      <Typography sx={{ mt: 2 }}>
        Total volume: {workout.weight * workout.sets * workout.reps} kg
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