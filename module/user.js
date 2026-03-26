const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  userName: {
    type: String,
    require: [true, 'userName is require']
  },
  email: {
    type: String,
    require: [true, 'email is require'],
    uniqe: true
  },
  password: {
    type: String,
    require: [true, 'Password is require']
  },
  userType: {
    type: String,
    enum: ['guest', 'host']
  },
  favourites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Home'
  }]
});


module.exports = mongoose.model('User', userSchema);