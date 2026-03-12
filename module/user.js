import { Schema, model } from 'mongoose';

const userSchema = Schema({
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
    type: Schema.Types.ObjectId,
    ref: 'Home'
  }]
});


export default model("User", userSchema); 