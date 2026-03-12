export function pagenotfound(req, res, next) {
  res.status(404).render('404', {
    currentPage: '404',
    isLogIn: req.isLogIn,
    user: req.session.user,
  });
}