import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const uri = process.env.MONGOURL;

async function Mongoose() {
    try {
        await mongoose.connect(uri);
        console.log("Connected successfully to MongoDB with Mongoose!");
    } catch (e) {
        console.log("Error connecting to MongoDB", e);
    }
}

export default Mongoose;


