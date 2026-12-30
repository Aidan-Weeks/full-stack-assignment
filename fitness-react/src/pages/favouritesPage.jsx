import { useContext } from 'react';
import { Link } from 'react-router';
import { Button, Card, CardActions, CardContent, Container, Typography } from '@mui/material';
import { FavouritesContext } from '../contexts/favouritesContext';

const FavouritesPage = () => {
  const { favourites, removeFromFavourites } = useContext(FavouritesContext);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" sx={{ mb: 3, fontWeight: 700 }}>
        Favourites
      </Typography>

      {favourites.length === 0 && <Typography>No favourites yet.</Typography>}

      {favourites.filter((f) => f.workoutId).map((f) => (
        <Card key={f._id} sx={{ mb: 2 }}>
          <CardContent>
           <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {f.workoutId.date.slice(0, 10)}
            </Typography>
            <Typography variant="h6">{f.workoutId.exercise}</Typography>
            <Typography>
            {f.workoutId.weight} kg · {f.workoutId.sets} × {f.workoutId.reps}
            </Typography>
            {f.note && <Typography sx={{ mt: 1, fontStyle: 'italic' }}>{f.note}</Typography>}
          </CardContent>
          <CardActions>
            <Button component={Link} to={`/workouts/${f.workoutId._id}`}>View</Button>
            <Button color="error" onClick={() => removeFromFavourites(f._id)}>Remove</Button>
          </CardActions>
        </Card>
      ))}
    </Container>
  );
};

export default FavouritesPage;