
const express = require('express');
const { body, validationResult } = require('express-validator');
const Helper = require('../models/Helper');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// Register a new helper
router.post('/register',
  upload.single('photo'),
  [
    body('name', 'Name is required').notEmpty(),
    body('email', 'Valid email is required').isEmail(),
    body('phone', 'Phone is required').notEmpty(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    body('profession', 'Profession is required').notEmpty(),
    body('address', 'Address is required').notEmpty(),
    body('aadhar', 'Aadhar is required').notEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { name, email, phone, password, profession, address, aadhar } = req.body;
      let helper = await Helper.findOne({ email });
      if (helper) {
        return res.status(400).json({ error: 'Email already exists' });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      // Store uploaded photo path
      const photoPath = req.file ? `/uploads/${req.file.filename}` : '';
      helper = new Helper({ name, email, phone, password: hashedPassword, profession, address, aadhar, photo: photoPath });
      await helper.save();
      const token = jwt.sign({ id: helper._id }, 'helper_jwt_secret', { expiresIn: '7d' });
      res.json({ token, helper });
    } catch (err) {
      res.status(500).json({ error: 'Registration failed' });
    }
  }
);


// Login helper and assign JWT token
router.post('/login', [
  body('email', 'Valid email is required').isEmail(),
  body('password', 'Password is required').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { email, password } = req.body;
    const helper = await Helper.findOne({ email });
    if (!helper) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    const match = await bcrypt.compare(password, helper.password);
    if (!match) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: helper._id }, 'helper_jwt_secret', { expiresIn: '7d' });
    const helperObj = helper.toObject();
    delete helperObj.password;
    res.json({ token, helper: helperObj });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;
