const Homes = require('../module/home');
const User = require('../module/user');


exports.userhome = (req, res, next) => {
  Homes.find().then((registeredhome) => {
    console.log("session", req.session);
    res.render('store/userhome', {
      registeredhome: registeredhome,
      currentPage: 'userhome',
      isLogIn: req.isLogIn,
      user: req.session.user,

    });
  });
};

exports.homelist = (req, res, next) => {
  Homes.find().then((registeredhome) => {
    res.render('store/home-list', {
      homes: registeredhome,
      currentPage: 'homelist',
      isLogIn: req.isLogIn,
      user: req.session.user,

    });
  });
};

exports.bookings = (req, res, next) => {
  Homes.find().then((registeredhomes) => {
    res.render('store/bookings', {
      homes: registeredhomes,
      currentPage: 'bookings',
      isLogIn: req.isLogIn,
      user: req.session.user,

    });
  });

};

exports.favourites = async (req, res, next) => {
  const userId = req.session.user._id;

  console.log('userid', userId);
  const user = await User.findById(userId).populate('favourites');
  console.log(user);

  res.render('store/favourites-list', {
    favouritesHome: user.favourites,
    currentPage: 'favourites',
    isLogIn: req.isLogIn,
    user: req.session.user,
  });
};

// use above our this one same output just change in favourites-list favouritesHome or favouriteWithDetails accordingly
// exports.favourites = (req, res, next) => {
//   Favourites.getFavourites(favourites => {
//     Homes.fetchAll().then(([registeredhome]) => {
//       const favouriteWithDetails = favourites.map(id => registeredhome.find(home => home._id === id));
//       res.render('store/favourites-list',{favouriteWithDetails:favouriteWithDetails,currentPage:'favourites'})
//     });
//   });
// };

exports.postAddToFavourites = async (req, res, next) => {
  console.log("postfav", req.body);
  const homeId = req.body.id;
  const userId = req.session.user._id;
  const user = await User.findById(userId);
  if (!user.favourites.includes(homeId)) {
    user.favourites.push(homeId);
    await user.save();
  }
  res.redirect('/user/favourites');
};

exports.postRemoveFavourites = async (req, res, next) => {
  const homeId = req.params.id;
  const userId = req.session.user._id;
  const user = await User.findById(userId);
  if (user.favourites.includes(homeId)) {
    user.favourites = user.favourites.filter(fav => fav != homeId);
    await user.save();
  }
  res.redirect("/user/favourites");

};


exports.homedetails = (req, res, next) => {
  const homeid = req.params.id;
  console.log(homeid);
  Homes.findById(homeid).then((home) => {

    if (!home) {
      console.log("home not found");
      res.redirect("/user/homelist");
    } else {
      console.log("home details", home);
      res.render('store/home-details', {
        home: home,
        currentPage: 'homedetails',
        isLogIn: req.isLogIn,
        user: req.session.user,
      });
    }
  });
};

exports.reserve = (req, res, next) => {
  res.render('store/reserve', {
    currentPage: 'reserve',
    isLogIn: req.isLogIn,
    user: req.session.user,
  });
};