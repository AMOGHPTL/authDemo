import express from "express";
import cors from 'cors';
import mongoose from "mongoose";
import bcrypt from 'bcrypt';
import User from "./models/user.js";
import session from "express-session";

const app = express();

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/authDemo")
  .then(() => {
    console.log("CONNECTED TO MONGO");
  })
  .catch((e) => {
    console.error("MongoDB connection error:", e.message);
  });

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const requireLogin = (req,res,next) => {
  if(!req.session.user_id){
    return res.status(401).json({error:'not authenticated'})
  }
  next();
}

const sessionConfig = {
  secret: "thisisthesecret",
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: 'lax', // Important for cross-origin requests
    maxAge: 1000 * 60 * 60
  }
}
app.use(session(sessionConfig));

//routes

app.post('/register', async(req,res)=>{
    const {formData} = req.body;
    const {username,password} = formData;
    const user = new User({username,password})
    await user.save();
      req.session.user_id = user._id;
    res.status(200).send('registered succesfully');
});

app.post('/login', async(req,res) => {
  const {formData} = req.body;
  const {username,password} = formData;
  const foundUser = await User.findAndValidate(username,password)
  if(foundUser){
    req.session.user_id = foundUser._id;
  res.send('valid password');
  }else{
    res.send('try again');
  }
})

app.post('/logout', (req,res) => {
  req.session.user_id = null;
  res.send("succesfully logged out")
})

app.get('/secret', requireLogin,(req,res) => {
  if(!req.session.user_id){
    res.status(500).send('login first')
  }else{
    res.send("this is the secret phrase you cant this until you are logged in")
  }
})

app.listen(5000, ()=>{
    console.log('serving on port 5000');
})