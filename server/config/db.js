require('dotenv').config();
const mongoose=require("mongoose")
const mongoURL = "mongodb://localhost:27017/farmerlink";
mongoose.connect(mongoURL)
.then(()=>{
    console.log("Database is connected"); 
})
.catch((error)=>{
    console.log("Error while connecting database", error); 
})

