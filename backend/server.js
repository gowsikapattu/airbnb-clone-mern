const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const Room = require("./models/Room");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend Working ✅");
});
app.post("/add-room", async (req, res) => {
  try {
    const newRoom = new Room(req.body);
    await newRoom.save();
    res.json("Room Added ✅");
  } catch (error) {
    res.json(error);
  }
});
app.get("/rooms", async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (error) {
    res.json(error);
  }
});
app.delete("/delete-room/:id", async (req, res) => {

  try {

    await Room.findByIdAndDelete(req.params.id);

    res.json("Room Deleted ✅");

  } catch (error) {

    res.json(error);

  }

});
app.put("/update-room/:id", async (req, res) => {

  try {

    await Room.findByIdAndUpdate(
      req.params.id,
      req.body
    );

    res.json("Room Updated ✅");

  } catch (error) {

    res.json(error);

  }

});
app.get("/rooms/:id", async (req, res) => {

  try {

    const room = await Room.findById(
      req.params.id
    );

    res.json(room);

  } catch (error) {

    res.status(500).json(error);

  }

});

app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.json({
      success: true,
      message: "Signup Successful",
    });

  } catch (err) {
    res.status(500).json(err);
  }
});
app.post("/login", async (req, res) => {
   console.log(req.body);
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email or Password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Email or Password",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login Successful",
      token,
      name: user.name,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Login Failed",
    });
  }
});
app.post("/forgot-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "Email not found",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    res.json({
      message: "Password Updated Successfully ✅",
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});