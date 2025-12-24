import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/database.js";
import userrouter from "./routes/user.js";
import todorouter from "./routes/todo.js";
import cookieParser from "cookie-parser";
import cors from 'cors'
const app = express();
dotenv.config();

// yai middleware json data parsing k liay  hotay hen;""
app.use(express.json());
app.use(cookieParser())
app.use(cors(
  {
    origin:"http://localhost:5173",
    credentials:true
  }
))

connectDB();

const PORT = process.env.PORT || 3000;

app.use("/", userrouter);
app.use("/", todorouter);

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
