import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./Router/router.js";
import Mongoose from "./Database/database.js";

dotenv.config();

const PORT = process.env.PORT || 4999;

const app = express();

app.use(cors());

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));


app.use("/v1", router);


Mongoose(); // connect to database


app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});

