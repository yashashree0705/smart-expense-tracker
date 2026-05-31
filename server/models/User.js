const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Profile configuration username string mapping property required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Security tracking profile contact registration email required'],
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'Cryptographic security verification hash passphrase key required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', UserSchema);