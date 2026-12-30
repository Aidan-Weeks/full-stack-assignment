import { useContext } from 'react';
import { Link } from 'react-router';
import { AppBar, Toolbar, Box, Typography, Button } from '@mui/material';
import { AuthContext } from '../contexts/authContext';

const Header = () => {
  const { isAuthenticated, userName, signout } = useContext(AuthContext);

  return (
    <AppBar position="static" elevation={0} sx={{ mb: 2 }}>
      <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 'bold' }}
          >
            Fitness Tracker
          </Typography>

          {isAuthenticated && (
            <Box component="nav" sx={{ display: 'flex', gap: 1 }}>
              <Button color="inherit" component={Link} to="/workouts">Workouts</Button>
              <Button color="inherit" component={Link} to="/favourites">Favourites</Button>
              <Button color="inherit" component={Link} to="/profile">Profile</Button>
            </Box>
          )}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {isAuthenticated ? (
            <>
              <Typography>Welcome {userName}!</Typography>
              <Button color="inherit" variant="outlined" onClick={signout}>Sign out</Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">Log in</Button>
              <Button color="inherit" variant="outlined" component={Link} to="/signup">Sign up</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;