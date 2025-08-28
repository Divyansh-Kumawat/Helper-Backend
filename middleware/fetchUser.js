const jwt = require('jsonwebtoken');
const User = require('../models/User');

const fetchUser = async (req, res, next) => {
  const token = req.header('auth-token');
  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });
  try {
    const data = jwt.verify(token, 'user_jwt_secret');
    req.user = await User.findById(data.id);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token.' });
  }
};

module.exports = fetchUser;
