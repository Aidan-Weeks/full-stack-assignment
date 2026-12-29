import { useState } from 'react';
import { Button, Container, Stack, TextField, Typography } from '@mui/material';

const SignupPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');

  return (
    <Container maxWidth="xs" sx={{ mt: 4 }}>
      <Stack component="form" spacing={2} onSubmit={(e) => e.preventDefault()}>
        <Typography variant="h4" component="h1">Sign up</Typography>
        <Typography>
          Use at least 8 characters, with an uppercase letter, a lowercase letter, a number and one of @$!%*?&
        </Typography>
        <TextField label="Username" required value={username} onChange={(e) => setUsername(e.target.value)} />
        <TextField label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <TextField label="Password again" type="password" required value={passwordAgain} onChange={(e) => setPasswordAgain(e.target.value)} />
        <Button type="submit" variant="contained">Register</Button>
      </Stack>
    </Container>
  );
};

export default SignupPage;