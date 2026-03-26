// Core Module
const path = require('path');

// External Module
const express = require('express');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const { default: mongoose } = require('mongoose');
const multer = require('multer');
const DB_PATH = "mongodb+srv://Avi2346:AvinashMDB@error404.i9jmkdh.mongodb.net/homes?retryWrites=true&tls=true&w=majority&appName=error404";

//Local Module
const userRouter = require("./routes/userRouter");
const hostRouter=require('./routes/hostRouter');
const authRouter = require("./routes/authRouter");
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/error-controller");

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

const store = new MongoDBStore({
  uri: DB_PATH,
  collection: 'sessions'
});

const randomString = (length) => {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, randomString(10) + '-' + file.originalname);
  }
});

const fileFilter =(req,file,cb)=>{
  if(['image/png','image/jpg','image/jpeg'].includes(file.mimetype)){
    cb(null,true);
  }else{
    cb(null,false);
  }
};

const multerOptions = {
  storage,fileFilter
};

app.use(express.urlencoded());
app.use(multer(multerOptions).single('imageUrl'));
app.use(express.static(path.join(rootDir, 'public')));
app.use('uploads/',express.static(path.join(rootDir,'uploads')));
app.use('/host/uploads',express.static(path.join(rootDir,'uploads')));
app.use('/user/uploads',express.static(path.join(rootDir,'uploads')));
app.use('/user/homedetails/uploads', express.static(path.join(rootDir, 'uploads')));

app.use(session({
  secret: "Ranjuu",
  resave: false,
  saveUninitialized: true,
  store
}));

app.use((req, res, next) => {
  req.isLogIn = req.session.isLogIn
  next();
});

app.use('/auth', authRouter);
app.use('/user', userRouter);

app.use("/host", (req, res, next) => {
  if (req.isLogIn) {
    next();
  } else {
    res.redirect("/auth/login");
  }
});

app.use('/host', hostRouter.hostRouter);

app.use(errorsController.pagenotfound);

const PORT = 2305;

mongoose.connect(DB_PATH).then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`Server running on PORT:${PORT}`);
  });
}).catch(err => {
  console.log('Error while connecting to Mongo: ', err);
});