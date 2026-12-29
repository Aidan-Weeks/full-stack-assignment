import jwt from 'jsonwebtoken';
import User from '../api/users/userModel';

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) throw new Error('No token');

    const decoded = jwt.verify(token, process.env.SECRET);
    const user = await User.findByUserName(decoded.username);
    if (!user) throw new Error('User not found');

    req.user = user;
    next();
  } catch (err) {
    console.error(`Verification failed: ${err.message}`);
    res.status(401).json({ message: 'Please log in' });
  }
};

export default authenticate;