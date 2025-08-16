var express =require("express");
var bodyparser = require("body-parser");
var upload = require("express-fileupload");
var session = require("express-session");
var admin_route = require("./routes/admin_route");
var user_route = require("./routes/user_route");
require("dotenv").config();

var app = express();

app.use(bodyparser.urlencoded({ extended: true }));
app.use(upload());
app.use(session({
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: true
}));

app.use("/admin", admin_route);
app.use("/", user_route);
app.use(express.static("public"));
app.set("view engine", "ejs");  



app.listen(process.env.PORT || 3000 );