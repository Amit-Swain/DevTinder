require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");
const app = express();
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");


// CORS configuration
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

connectDB()
  .then(() => {
    console.log("Databse connection established..");
    app.listen(process.env.PORT, () => {
      console.log("Server is successfully running on port 7777");
    });
  })
  .catch((err) => {
    console.error("Database cannot be connected!!");
  });

// const startServer = async () => {
//   try {
//     await connectDB();
//     app.listen(7777, () => {
//       console.log("Server is successfully running on port 7777");
//     });
//   } catch (err) {
//     console.error("Database cannot be connected!!", err);
//   }
// };

// startServer();
