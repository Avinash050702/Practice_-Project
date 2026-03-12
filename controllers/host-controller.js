const Homes = require("../module/home");
const fs = require('fs');

exports.hosthome = (req, res, next) => {
  Homes.find().then((registeredhomes) => {
    console.log("host home");
    res.render('host/hosthome',
      {
        homes: registeredhomes,
        currentPage: 'home',
        isLogIn: req.isLogIn,
        user: req.session.user,
      });
  });
};

exports.hostaddhome = (req, res, next) => {
  console.log("host addhome");
  res.render('host/addhome', {
    editing: false,
    title: "Add Home",
    currentPage: 'add-home',
    isLogIn: req.isLogIn,
    user: req.session.user,
  });
};

exports.hostpostaddhome = (req, res, next) => {
  console.log(req.body);
  const { houseName, price, rating, location, description } = req.body;
  console.log(req.file);
  if (!req.file) {
    console.log('no image provided!');
    return res.status(422).send('no image provided');
  }

  const imageUrl = req.file.path;
  const home = new Homes({
    houseName,
    price,
    rating,
    location,
    imageUrl,
    description
  });
  // console.log("Data for DB insert:", [home.houseName, home.price, home.rating, home.location, home.imageUrl, home.description]);
  home.save().then(() => {
    console.log('home insert successfully');
  });
  res.redirect('/host/home');
};


exports.getEditHome = (req, res, next) => {
  const id = req.params.id;
  const editing = req.query.editing === 'true';
  Homes.findById(id).then((home) => {
    if (!home) {
      console.log('home not found!!');
      return res.redirect('/host/home');
    }
    console.log(id, editing, home);
    res.render('host/addhome', {
      home,
      editing,
      title: "Edit Home",
      currentPage: 'hosthome',
      isLogIn: req.isLogIn,
      user: req.session.user,

    });
  });
};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, rating, location, description } = req.body;
  Homes.findById(id).then(home => {
    home.houseName = houseName;
    home.price = price;
    home.rating = rating;
    home.location = location;
    home.description = description;
    if (req.file) {
      fs.unlink(home.imageUrl, (err) => {
        console.log('error deleting old imageUrl');
      });
      home.imageUrl = req.file.path;
    }

    home.save().then(result => {
      console.log('saved editing home !!', result);
    }).catch(error => {
      console.log('error saving editing home !!', error);
    });
    res.redirect('/host/home');

  }).catch(err => {
    console.log("Error while Editing home!!", err);
  })
};


exports.postDelete = (req, res, next) => {
  const id = req.params.id;
  console.log("come to delete", id);
  Homes.findByIdAndDelete(id).then(() => {
    res.redirect('/host/home');
  }).catch((error) => {
    console.log("error while deleting", error);
  });
};


exports.hosthomelist = (req, res, next) => {
  res.render('host/host-home-list', {
    currentPage: 'host-home-list',
    isLogIn: req.isLogIn,
    user: req.session.user,

  })
};





// exports.registeredhome = registeredhome;