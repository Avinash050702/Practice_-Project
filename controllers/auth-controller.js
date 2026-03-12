const { check, validationResult } = require("express-validator");
const User = require("../module/user");
const bcrypt = require('bcryptjs');

exports.getLogin = (req, res, next) => {
  res.render('auth/login', {
    currentPage: 'login',
    isLogIn: false,
    errors: [],
    oldInput: [],
    user: {}
  });
};

exports.PostLogin = async (req, res, next) => {
  console.log("post login", req.body);
  const { email, password } = req.body;
  console.log(email);
  const user = await User.findOne({ email });
  console.log('login user', user);
  if (!user) {
    return res.status(422).render('auth/login', {
      currentPage: 'login',
      isLogIn: false,
      oldInput: { email },
      errors: ['user not found!!'],
      user: {},
    });
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(422).render('auth/login', {
      currentPage: 'login',
      isLogIn: false,
      errors: ['invalid password!!'],
      oldInput: { email },
      user: {},
    });
  }
  req.session.isLogIn = true;
  req.session.user = user;
  // res.cookie('isLogIn','true');
  // req.isLogIn=true;
  await req.session.save();

  res.redirect("/user/userhome");
};

exports.postLogOut = (req, res, next) => {
  // res.cookie('isLogIn', false);
  req.session.destroy(() => {
    res.redirect("/auth/login");

  });
};

exports.getSignUp = (req, res, next) => {
  res.render("auth/signup", {
    currentPage: 'signup',
    isLogIn: false,
    errors: [],
    oldInput: {
      userName: '',
      email: '',
      password: '',
      confirmPassword: '',
      userType: [],
      user: {},
    }
  });
};

exports.postSignUp = [
  check('userName')
    .isLength({ min: 5 })
    .withMessage('usrName Must be at least 5 charcter ')
    .matches(/[A-Za-z0-9]/)
    .withMessage('userName only alphabet and number')
    .trim(),

  check('email')
    .isEmail()
    .withMessage('Enter valid Email Adress'),
  check('password')
    .trim()
    .isLength({ min: 8 })
    .matches(/[A-Z]/)
    .withMessage('Must contain at least one uppercase letter')
    .withMessage('password must be 8 character')
    .matches(/[a-z]/)
    .withMessage('Must contain at least one lowercase letter')
    .matches(/[0-9]/)
    .withMessage('Must contain at least one digit ')
    .matches(/[!@#$%^&*]/)
    .withMessage('Must contain at least one Special letter'),
  check('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Password do not match');
      }
      return true;
    }),
  check('userType')
    .trim()
    .isIn(['guest', 'host'])
    .withMessage('select User type')
    .notEmpty()
    .withMessage("userType can't be empty")

  ,
  (req, res, next) => {
    console.log(req.body);
    const { userName, password, email, userType } = req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {

      return res.status(422).render('auth/signup', {
        currentPage: 'signup',
        isLogIn: false,
        errors: errors.array().map(err => err.msg),
        oldInput: { userName, email, password, userType },
        user: {},
      });
    }
    bcrypt.hash(password, 12).then(hashPassword => {
      const user = new User({ userName, email, password: hashPassword, userType });
      return user.save();
    }).then(() =>
      res.redirect('/auth/login'))
      .catch(err => {
        res.status(422).render('auth/signup', {
          currentPage: 'signup',
          isLogIn: 'false',
          errors: [err.message],
          oldInput: { userName, email, password, userType },
          user: {},
        });
      });
  }];
