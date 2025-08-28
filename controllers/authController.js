const User = require('../models/User');
const Helper = require('../models/Helper');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  try {
    const { email, password, type, ...rest } = req.body;
    let existing;
    if (type === 'user') {
      existing = await User.findOne({ email });
      if (existing) return res.status(400).json({ error: 'Email already exists' });
      const hashed = await bcrypt.hash(password, 10);
      const user = new User({ email, password: hashed, type, ...rest });
      await user.save();
      res.json({ success: true, user });
    } else if (type === 'professional_helper' || type === 'casual_helper') {
      existing = await Helper.findOne({ email });
      if (existing) return res.status(400).json({ error: 'Email already exists' });
      const hashed = await bcrypt.hash(password, 10);
      const helper = new Helper({ email, password: hashed, profession: rest.profession, ...rest });
      await helper.save();
      res.json({ success: true, helper });
    } else {
      res.status(400).json({ error: 'Invalid type' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, type: user.type }, 'your_jwt_secret', { expiresIn: '7d' });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
};

module.exports = {
  register,
  login
};
