const express = require('express');

const app = express();

// This will only handle GET call to /user
app.get("/user/:id/:age", (req,res)=>{
    // console.log(req.query);
    console.log(req.params);
    res.send({firstName: "Amit", lastName: "Swain"})
})

app.post("/user", (req,res)=>{
    // saving data to DB
    res.send("Data successfully saved to the database");
})

app.delete("/user", (req,res)=>{
    res.send("Deleted Successfully!");
})

app.use("/test", (req,res)=>{
    res.send("Hello from the server!");
})

app.listen(7777, ()=>{
    console.log("Server is successfully running on port 7777");
});