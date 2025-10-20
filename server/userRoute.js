const mongoose = require("mongoose");
const ex = require("express");
const userApp = ex.Router();
const User = require("./User");
const expressAsyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
userApp.get("/home", (req, res) => {
  res.send("User Home Page");
});

//middleware to check if user is logged in
const verifyToken = (req, res, next) => {
  let token = req.headers["authorization"];

  if (token && token.startsWith("Bearer ")) {
    token = token.slice(7, token.length).trimLeft();
  }
  if (!token) {
    return res.status(401).send({ message: "Unauthorized" });
  }
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).send({ message: "Forbidden" });
    }
    req.user = decoded;
    next();
  });
};
// SignUp
userApp.post(
  "/signup",
  expressAsyncHandler(async (req, res) => {
    const { name, email, age, password } = req.body;
    //check user exists already
    const userInDb = await User.find({ email });
    if (userInDb.length > 0) {
      return res.status(400).send({ message: "User already exists" });
    }
    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //create new user object
    const userObj = new User({
      name,
      email,
      age,
      password: hashedPassword,
    });
    const userDoc = await userObj.save();
    if (userDoc) {
      res
        .status(201)
        .send({ message: "User created successfully", payload: userDoc });
    } else {
      res.status(400).send({ message: "User creation failed" });
    }
  })
);

//login
userApp.post(
  "/login",
  expressAsyncHandler(async (req, res) => {
    // get email and password from request body
    const { email, password } = req.body;
    // find user in database
    const userInDb = await User.findOne({ email });
    // check if user exists
    if (!userInDb) {
      return res.status(400).send({ message: "User not found" });
    }
    // check if password is correct
    const isPasswordCorrect = await bcrypt.compare(password, userInDb.password);
    if (!isPasswordCorrect) {
      return res.status(400).send({ message: "Invalid password" });
    }
    // generate token
    const token = jwt.sign({ email: userInDb.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    // send response
    res.status(200).send({ message: "Login successful", token });
  })
);

//to profile page
userApp.get(
  "/profile",
  verifyToken,
  expressAsyncHandler(async (req, res) => {
    res.send({ message: "User Profile", payload: req.user });
  })
);
module.exports = userApp;
