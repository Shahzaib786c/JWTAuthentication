import express from 'express';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
dotenv.config();
import router from "./routes/authRoutes.js";

const app = express();

connectDB();

app.use(express.json());
app.use("/api/register", router)


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
