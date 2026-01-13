const Url = require("../model/url");

exports.loginPage = (req, res) => {
  res.render("login");
};

exports.registerPage = (req, res) => {
  res.render("register");
};

exports.dashboardPage = async (req, res) => {
  if (!req.session.userId) return res.redirect("/");

  const urls = await Url.find({ userId: req.session.userId });
  res.render("dashboard", { urls });
};
