const jwt = require('jsonwebtoken');
const Helper = require('../models/Helper');

const fetchHelper = async (req, res, next) => {
  const token = req.header('auth-token');
  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });
  try {
    const data = jwt.verify(token, 'helper_jwt_secret');
    req.helper = await Helper.findById(data.id);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token.' });
  }
};

module.exports = fetchHelper;
