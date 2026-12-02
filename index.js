import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"


import urlRoutes from "./routes/url.js"
import userRoutes from "./routes/user.route.js"
import connectDB from "./connection.js"

dotenv.config();
const app = express();
await connectDB();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.CLIENT_URL
    ].filter(Boolean),
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use("/url",urlRoutes);
app.use("/user",userRoutes);

app.get("/health",(req,res)=>{
    res.send({message:"server is running"})
})


let PORT = process.env.PORT || 5500
app.listen(PORT,()=>{
    console.log("server running at",PORT)
})
