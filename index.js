const express = require("express");
require("dotenv").config();
const path = require("path");

const connectdb = require("./db/connect");
const sessionconfig = require("./db/session");

const pageRoutes = require("./routes/routes.pages");
const authRoutes = require("./routes/routes.user");
const urlRoutes = require("./routes/routes.url");

const app = express();

app.use(express.static(path.join(__dirname, "views")));


// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(sessionconfig);

// db
connectdb();

// routes
app.use("/", pageRoutes);           // EJS pages
app.use("/api/auth", authRoutes);   // login/register/logout
app.use("/url", urlRoutes);         // url shortener

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
