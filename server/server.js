import express from "express";
import cors from 'cors';
import mongoose from "mongoose";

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

app.post('/register',(req,res)=>{
    const {formData} = req.body;
    const {username,password} = formData;
    res.send({username,password});
})

app.listen(5000, ()=>{
    console.log('serving on port 5000');
})