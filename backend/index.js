import express from 'express'
import dotenv from 'dotenv';
import connectDB from './db/index.js';
import { User } from './models/user.model.js';
import { router } from './routes/auth.routes.js';
import { noteRouter } from './routes/note.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors'

dotenv.config()

const app = express();
const PORT = 3000;

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json()); // Iska kaam hai client se aane wale JSON data ko read karke req.body mein available karwana.
// "express.json() is a built-in Express middleware that parses incoming JSON request bodies and makes the parsed data available in req.body."

app.use(cookieParser()); // request and response dono ke pass cookie ka access hai;

connectDB();

app.get('/',(req,res) =>{
   res.send("Home page is showing");
})

// ek base route banao fir alag alag route ko call kar do;
app.use("/api/notes",router);
app.use("/api/notes",noteRouter);

app.get('/contact',(req,res) =>{
    res.send("contact details is given below");
})

app.listen(PORT, () =>{
    console.log(`App is listening on PORT, ${PORT}`)
})