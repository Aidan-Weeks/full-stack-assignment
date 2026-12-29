import { useContext, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { AuthContext } from '../contexts/authContext';
import { Alert, Button, Container, Stack, TextField, Typography } from '@mui/material';
import { signup } from '../api/auth-api';

const SignupPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');
  const [error, setError] = useState('');
  const { isAuthenticated, authenticate } = useContext(AuthContext);

  if (isAuthenticated) {
  return <Navigate to="/workouts" replace />;
}

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== passwordAgain) {
        setError('Passwords do not match');
        return;
    }

    signup(username, password)
  .then(() => authenticate(username, password))
  .catch((err) => setError(err.message));

    };
  return (
    <Container maxWidth="xs" sx={{ mt: 4 }}>
     <Stack component="form" spacing={2} onSubmit={handleSubmit}>
        <Typography variant="h4" component="h1">Sign up</Typography>
        <Typography>
          Use at least 8 characters, with an uppercase letter, a lowercase letter, a number and one of @$!%*?&
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Username" required value={username} onChange={(e) => setUsername(e.target.value)} />
        <TextField label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <TextField label="Password again" type="password" required value={passwordAgain} onChange={(e) => setPasswordAgain(e.target.value)} />
        <Button type="submit" variant="contained">Register</Button>
        <Typography>
          Already registered? <Link to="/login">Log in</Link>
        </Typography>
      </Stack>
    </Container>
  );
};

export default SignupPage;