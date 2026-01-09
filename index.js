const express=require('express');
const app=express();
const mongoose=require('mongoose')
const userRoutes=require('./route')
app.use(express.json())
const port=3000;
const connectDB=async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/crudDB');
        console.log("Database connected successfully")
    }
    catch(err){
        console.log("Database connection failed",err.message);
}
}

connectDB();

app.use('/api',userRoutes);


app.listen(port,()=>{
    console.log(`server is running on ${port}`);
})