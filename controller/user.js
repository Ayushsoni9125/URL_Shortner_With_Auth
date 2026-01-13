const User = require('../model/user');

exports.register = async(req,res) => {
  const { email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.render("register", {
      error: "Email already registered"
    });
  }
  
  await User.create({ email, password })
  res.redirect("/dashboard");
}

exports.login = async(req,res) => {
  const { email, password } = req.body;
  const user = await User.findOne({email});
  if (!user || user.password !== password) {
    return res.render("login", {
      error: "Invalid email or password"
    });
  }

  req.session.userId = user._id;
  res.redirect("/dashboard");
}

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
};
