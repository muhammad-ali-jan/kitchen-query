const express=require("express");
const mongoose=require("mongoose")
const cors=require("cors")
const authRoutes=require("./routes/auth")
const PORT=5000;
const authMiddleware=require('./middlewares/auth')


const app=express();


app.use(cors());
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/mernAuth").then(()=>console.log("database connected successfully"))


app.get('/dashboard',authMiddleware,(req,res)=>{
    res.send("welcome to our backend,");

})


app.use("/api/auth",authRoutes)

app.listen(PORT,()=>console.log("server is running on port = "+PORT))