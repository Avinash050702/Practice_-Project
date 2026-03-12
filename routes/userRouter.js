// const path = require("path");
const express = require("express");
const userRouter = express.Router();
// const rootDir = require("../utils/pathUtil");
const { userhome, favourites, bookings, homelist, homedetails, reserve, postAddToFavourites, postRemoveFavourites } = require('../controllers/store-controller.js');

userRouter.get("/userhome", userhome);
userRouter.get("/bookings", bookings);
userRouter.post("/favourites", postAddToFavourites);
userRouter.get("/favourites", favourites);
userRouter.post("/favourites/:id", postRemoveFavourites)
userRouter.get('/homelist', homelist);
userRouter.get("/homedetails/:id", homedetails);
userRouter.get('/reserve', reserve);

module.exports = userRouter;