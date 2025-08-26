const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/loginDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.get("/", (req, res) => res.render("login"));
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register"));

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    await new User({ username, password: hashedPassword }).save();
    res.redirect("/login");
  } catch (err) { res.send(err.message); }
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.send("User not found!");
  const isMatch = await bcrypt.compare(password, user.password);
  if (isMatch) res.render("home", { username });
  else res.send("Invalid password!");
});

// Tutorial Routes
app.get("/home", (req,res)=>res.render("home",{username:"User"}));
app.get("/teluguTutorials", (req,res)=>res.render("teluguTutorials"));
app.get("/hindiTutorials", (req,res)=>res.render("hindiTutorials"));
app.get("/englishTutorials", (req,res)=>res.render("englishTutorials"));
app.get("/tamilTutorials", (req,res)=>res.render("tamilTutorials"));
app.get("/malayalamTutorials", (req,res)=>res.render("malayalamTutorials"));
app.get("/about", (req,res)=>res.send("About Page"));
app.get("/contact", (req,res)=>res.send("Contact Page"));
app.get("/logout", (req,res)=>res.redirect("/login"));

app.listen(3000, ()=> console.log("Server running at http://localhost:3000"));
