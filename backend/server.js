import express from "express"
import mongoose from "mongoose";

const app = express();
const PORT = 6969;

mongoose.connect()

app.listen(PORT, () =>{
    console.log("Ascult alternosfera");
})