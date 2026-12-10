const express = require("express");

const app = express();

app.use(
  "/user",
  (req, res, next) => {
    // console.log("route handle 1 called");
    next();
    
  },
  (req,res,next) => {
    // res.send("Response 2..");
    next();
    // res.send("Response 2..");
  },
  (req,res, next) => {
    // next();
  }
);

app.listen(7777, () => {
  console.log("Server is successfully running on port 7777");
});
