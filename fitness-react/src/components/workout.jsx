import { useContext, useState } from 'react';
import Card from '@mui/material/Card';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { FavouritesContext } from '../contexts/favouritesContext';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import WorkoutForm from './WorkoutForm';
import Button from '@mui/material/Button';
import { Link } from 'react-router';

function Workout ({workout, onUpdate, onDelete }){
    const [editing, setEditing] = useState(false);
    const { favourites, addToFavourites, removeFromFavourites } = useContext(FavouritesContext);
    const favourite = favourites.find((f) => f.workoutId?._id === workout._id);
    
    const toggleFavourite = () => {
      if (favourite) {
        removeFromFavourites(favourite._id);
      } else {
        addToFavourites(workout._id);
      }
    };
    if (editing) {
    return (
        <Card sx={{ mb: 2, p: 2 }}>
        <WorkoutForm
          initialValues={{ ...workout, date: workout.date.slice(0, 10) }}
          submitLabel="Save"
          onSubmit={(updated) => {
            onUpdate(updated);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </Card>
    );
  }

  return (
    <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: 0 }}>
        <Typography variant="body2" color="text.secondary">{workout.date.slice(0, 10)}</Typography>
        <Typography variant="h6">{workout.exercise}</Typography>
        <Typography>{workout.weight} kg · {workout.sets} × {workout.reps}</Typography>
      </CardContent>
 <CardActions>
    <Button component={Link} to={`/workouts/${workout._id}`}>View</Button>

        <IconButton aria-label="edit" onClick={() => setEditing(true)}>
          <EditIcon />
        </IconButton>
        <IconButton aria-label="delete" onClick={() => onDelete(workout._id)}>
          <DeleteIcon color="error" />
        </IconButton>
        <IconButton aria-label="favourite" onClick={toggleFavourite}>
          {favourite ? <StarIcon color="primary" /> : <StarBorderIcon />}
        </IconButton>
      </CardActions>
    </Card>
  );
}

export default Workout;