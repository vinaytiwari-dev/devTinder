const express = require("express");
const app = express();

// this code overrides everything now any route does not work
// app.use("/", (req, res) => {
//     res.send("Hello from dashboard!"); 
// })


// app.use("/hello", (req, res) => {
//     res.send("Hello Hello Hello!"); 
// })


// This will only handle to GET call to /user
// app.get("/user", (req, res) => {
//     console.log(req.query)
//     res.send({ firstName : "Vinay", lastName : "Tiwari" })
// })

// app.get("/user/:userId/:name/:password", (req, res) => {
//     console.log(req.params)
//     res.send({ firstName : "Vinay", lastName : "Tiwari" })
// })


// app.post("/user", (req, res) => {
//     console.log("Save Data to the database");
//     res.send("Data successfully saved to the database!");
// })

// app.delete("/user", (req, res) => {
//     res.send("Deleted successfully!");
// })


// // This will match all the HTTP method API calls to /test
// app.use("/test", (req, res) => {
//     res.send("Hello from the server!"); 
// })

app.use("/user", 
    (req, res, next) => {
        console.log("Handling the route user!!");
        // res.send("Response!!")
        next();
    }, 
    (req, res, next) => {
        console.log("Handling the route user 2!!")
        // res.send("2nd Response!!")
        next();
    },
    (req, res, next) => {
        console.log("Handling the route user 3!!")
        // res.send("3rd Response!!")
        next();
    },
    (req, res, next) => {
        console.log("Handling the route user 4!!")
        // res.send("4th Response!!")
        next();
    },
    (req, res) => {
        console.log("Handling the route user 5!!")
        res.send("5th Response!!")
    }
)

app.listen(3000, ()=> {
    console.log("Server is successfully listening on port 3000...");
});