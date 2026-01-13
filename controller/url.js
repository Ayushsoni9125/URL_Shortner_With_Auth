
const Url = require('../model/url');

const { nanoid } = require('nanoid');

exports.createshortUrl = async(req,res) => {
  const { originalUrl } = req.body;
  const shortCode = nanoid(8);
  await Url.create({
    originalUrl,
    shortCode,
    userId: req.session.userId,
  })

  res.redirect("/dashboard");
}


exports.redirectUrl = async(req,res) => {
  const url = await Url.findOne({shortCode: req.params.code});
  if(!url){
    return res.json({error: 'Url not found'});
    }
    res.redirect(url.originalUrl);
}