var express = require("express");
var router = express.Router();


router.get("/", (req, res) => {
    res.render("user/home.ejs");
});

router.get("/about", (req, res) => {
    res.render("user/about.ejs");
});

router.get("/categories", (req, res) => {
    res.render("user/categories.ejs");
});

router.get("/gallery", (req, res) => {
    res.render("user/gallery.ejs");
});

router.get("/contact", (req, res) => {
    res.render("user/contact.ejs");
});

router.get("/blog", (req, res) => {
    res.render("user/blog.ejs");
});

router.get("/blog_details", (req, res) => {
    res.render("user/blog_details.ejs");
});




module.exports = router;