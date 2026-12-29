import { Link } from 'react-router';
import { Container, Typography } from '@mui/material';

const StartPage = () => (
  <Container sx={{ textAlign: 'center', mt: 4 }}>
    <Typography variant="h4" component="h1" gutterBottom>
      Fitness Tracker
    </Typography>
    <Typography>
      View your <Link to="/workouts">Workouts</Link> or your <Link to="/profile">Profile</Link>.
    </Typography>
    <Typography>
      <Link to="/login">Log in</Link> or <Link to="/signup">Sign up</Link> to track your lifts!
    </Typography>
  </Container>
);

export default StartPage;