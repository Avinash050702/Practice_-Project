const express = require('express');
const authRouter = express.Router();

const { getLogin, PostLogin, postLogOut, getSignUp, postSignUp } = require('../controllers/auth-controller.js');

authRouter.get("/login", getLogin);
authRouter.post("/login", PostLogin);
authRouter.post("/logout", postLogOut);
authRouter.get("/signup", getSignUp);
authRouter.post("/signup", postSignUp);

module.exports = authRouter;
