import cookieParser from "cookie-parser";
import express from "express";
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config();
import morgan from "morgan"
import helmet from "helmet";   

const app = express();
app.use(cors({
    Credentials: true,
    origin: process.env.FRONTEND_URL
}))
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(helmet({
    crossOriginResourcePolicy: false,
}));

const PORT = 8080 || process.env.PORT;

app.get("/", (req, res) => {
    /// server to client
    res.json({
        message : "Server is running perfectly"
    })
    })


app.listen(PORT, () => {
    console.log("Server is running", PORT);
});