const express = require('express');

const isAuth = require('../middleware/isAuth');

const { createshortUrl, getmyUrl, redirectUrl } = require('../controller/url');

const router = express.Router();

router.post("/shorten", isAuth, createshortUrl);

router.get("/:code", redirectUrl);

module.exports = router;
