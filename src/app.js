const express = require('express');

const app = express();

// This will handle all request (GET, POST, DELETE, PUT, PATCH)
// app.use("/user", (req, res)=>{
//     res.send({firstName: "Amit", lastName: "Swain"});
// })

app.get("/user/:id/:name", (req, res)=>{
    // console.log(req.query); // http://localhost:8888/user&name=Amit&age=34
    console.log(req.params); // Postman Url http://localhost:8888/user/101/Amit
    res.send("Get data from user");
})

app.post("/user", (req, res)=>{
    res.send("Save data to the db..");
})

app.delete("/user", (req, res)=>{
    res.send("Delete data from the db..");
})

app.listen(8888, ()=>{
    console.log("Server is successfully running on port 8888");
})