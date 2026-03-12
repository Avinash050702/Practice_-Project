// const path = require("path");
const express = require("express");
const bodyparse = require("body-parser");
const hostRouter = express.Router();
// const rootDir = require('../utils/pathUtil')
const gethome = require('../controllers/host-controller');
// we can use above or below one 
// const {hostaddhome,hosthome,hostpostaddhome}=require('../controllers/host-controller');  

hostRouter.get("/home", gethome.hosthome);
hostRouter.get("/add-home", gethome.hostaddhome);
hostRouter.get("/addhome/:id", gethome.getEditHome);

hostRouter.use(bodyparse.urlencoded());
// userRoute.use(express.urlencoded());

hostRouter.post("/add-home", gethome.hostpostaddhome);
hostRouter.post("/addhome", gethome.postEditHome);
hostRouter.post("/delete-home/:id",gethome.postDelete);

exports.hostRouter = hostRouter;
