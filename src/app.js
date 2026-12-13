const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.post("/signup", async (req, res)=>{
    // Creating a new instance of the User model
    const user = new User({
        firstName: "Rohit",
        lastName: "Sharma",
        emailId: "rohit@gmail.com",
        password: "rohit@123"
    });
    try{
        await user.save();
        res.send("User added successfully!!");
    }catch(err){
        res.status(400).send("Error saving user: "+ err.message);
    }
    
})

connectDB().then(()=>{
    console.log("Databse connection established..");
    app.listen(7777, () => {
        console.log("Server is successfully running on port 7777");
    });
}).catch(err=>{
    console.error("Database cannot be connected!!");
})

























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
