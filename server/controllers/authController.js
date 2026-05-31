const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    let profileExists = await User.findOne({ email });
    if (profileExists) {
      return res.status(400).json({ message: 'Profile account entity matching email identifier already initialized.' });
    }

    // Generate cryptographic salt rounds loop
    const cryptographicSalt = await bcrypt.genSalt(10);
    const complexHashPassword = await bcrypt.hash(password, cryptographicSalt);

    const newProfile = new User({ username, email, password: complexHashPassword });
    await newProfile.save();

    const signedToken = jwt.sign({ id: newProfile._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.status(201).json({ token: signedToken, user: { id: newProfile._id, username: newProfile.username, email: newProfile.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userProfile = await User.findOne({ email });
    if (!userProfile) {
      return res.status(400).json({ message: 'Invalid clearance credentials provided.' });
    }

    const passphraseMatch = await bcrypt.compare(password, userProfile.password);
    if (!passphraseMatch) {
      return res.status(400).json({ message: 'Invalid credentials. Password decryption trace failed.' });
    }

    const signedToken = jwt.sign({ id: userProfile._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token: signedToken, user: { id: userProfile._id, username: userProfile.username, email: userProfile.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};