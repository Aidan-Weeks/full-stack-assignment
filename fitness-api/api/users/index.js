import express from 'express';
import jwt from 'jsonwebtoken';
import User from './userModel';

const router = express.Router();

// Register or log in
router.post('/', async (req, res) => {
  const { username, password } = req.body ?? {};
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password are required' });
  }
  if (req.query.action === 'register') {
    await registerUser(req, res);
  } else {
    await authenticateUser(req, res);
  }
});

async function registerUser(req, res) {
  const { username, password } = req.body;

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      success: false,
      message: 'Password needs at least 8 characters, with an uppercase letter, a lowercase letter, a number and one of @$!%*?&',
    });
  }

  if (await User.findByUserName(username)) {
    return res.status(409).json({ success: false, message: 'Username already taken' });
  }
  await User.create({ username, password });
  res.status(201).json({ success: true, message: 'User created' });
}

async function authenticateUser(req, res) {
  const { username, password } = req.body;
  const user = await User.findByUserName(username);

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Wrong username or password' });
  }
  const token = jwt.sign({ username: user.username }, process.env.SECRET, { expiresIn: '1d' });
  res.status(200).json({ success: true, token: 'BEARER ' + token });
}

export default router;