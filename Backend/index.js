import express from "express"
import mongoose from "mongoose";
import dotenv from "dotenv"
import bookRoute from "./routes/book.route.js"
import userRoute from "./routes/user.route.js"
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json())

dotenv.config();

const Port = process.env.Port||4000;
const URI=process.env.MongoDBURI

//connect to mongoDB
try {
  mongoose.connect(URI,{
    useNewUrlParser:true,
    useUnifiedTopology:true
  })
  console.log("Connected to mongoDB")
} catch (error) {
  console.log("Error:",error)
}

//defining routes
app.use("/book",bookRoute)
app.use("/user",userRoute)

app.listen(Port, () => {
  console.log(`Server is listening on port ${Port}`)
})
