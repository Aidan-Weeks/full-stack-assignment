import { useContext, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router';
import { Alert, Button, Container, Stack, TextField, Typography } from '@mui/material';
import { AuthContext } from '../contexts/authContext';

const LoginPage = () => {
  const { isAuthenticated, authenticate } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to={location.state?.from?.pathname ?? '/workouts'} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    authenticate(username, password).catch((err) => setError(err.message));
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 4 }}>
      <Stack component="form" spacing={2} onSubmit={handleSubmit}>
        <Typography variant="h4" component="h1">Log in</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Username" required value={username} onChange={(e) => setUsername(e.target.value)} />
        <TextField label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" variant="contained">Log in</Button>
        <Typography>
          Not registered? <Link to="/signup">Sign up</Link>
        </Typography>
      </Stack>
    </Container>
  );
};

export default LoginPage;