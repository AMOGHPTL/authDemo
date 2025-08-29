import express from "express";
import cors from 'cors';
import mongoose from "mongoose";
import bcrypt from 'bcrypt';
import User from "./models/user.js";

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

//routes

app.post('/register', async(req,res)=>{
    const {formData} = req.body;
    const {username,password} = formData;
    const hash = await bcrypt.hash(password,12);
    const user = new User({username:username,password:hash})
    user.save();
    res.status(200).send('registered succesfully');
});

app.post('/login', async(req,res) => {
  const {formData} = req.body;
  const {username,password} = formData;
  const user = await User.findOne({username});
  const validPassword = await bcrypt.compare(password,user.password);
  if(validPassword){
  res.send('valid password');
  }else{
    res.send('try again');
  }
})

app.listen(5000, ()=>{
    console.log('serving on port 5000');
})