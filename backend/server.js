import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js"
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();


app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true
    })
);


app.use(express.json());
app.use(cookieParser());

app.use("/auth",authRoutes);

const PORT = process.env.PORT|| "http://localhost:5000"

app.listen(PORT, () => {
    console.log(`Serving running on the ${PORT}`)
})