const express = require("express");
// require("./config/database");
const connectDB = require("./config/database");
const User = require("./models/user");

const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies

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

// app.use("/user", 
//     (req, res, next) => {
//         console.log("Handling the route user!!");
//         // res.send("Response!!")
//         next();
//     }, 
//     (req, res, next) => {
//         console.log("Handling the route user 2!!")
//         // res.send("2nd Response!!")
//         next();
//     },
//     (req, res, next) => {
//         console.log("Handling the route user 3!!")
//         // res.send("3rd Response!!")
//         next();
//     },
//     (req, res, next) => {
//         console.log("Handling the route user 4!!")
//         // res.send("4th Response!!")
//         next();
//     },
//     (req, res) => {
//         console.log("Handling the route user 5!!")
//         res.send("5th Response!!")
//     }
// )

// const { adminAuth, userAuth } = require("./middlewares/auth");

// // Handle Auth Middleware for all GET, POST, DELETE, PUT requests to /admin
// app.use('/admin', adminAuth);

// app.get('/user', userAuth, (req, res, next) => {
//     res.send("USer Data Sent");
// });

// app.get('/admin/getAllData', (req, res) => {
//     // Logic of checking if the request is authorized
//     // const token = 'xyz';
//     // const isAdminAuthorized = token === 'xyz'; // This is just a dummy check for demonstration
    
//     // if (isAdminAuthorized) {
//         // If authorized, send the data
//         res.send("All Data Sent");
//     // } else {
//     //     // If not authorized, send a 403 Forbidden response
//     //     res.status(401).send( "You are not authorized to access this data.");
//     // }
// })

// app.get('/admin/deleteUser', (req, res) => {
//     // Logic of checking if the request is authorized
//     // const token = 'xyz';
//     // const isAdminAuthorized = token === 'xyz'; // This is just a dummy check for demonstration
    
//     // if (isAdminAuthorized) {
//         // If authorized, send the data
//         res.send("User Deleted");
//     // } else {
//     //     // If not authorized, send a 403 Forbidden response
//     //     res.status(401).send( "You are not authorized to access this data.");
//     // }
// })

// app.use("/", (err, req, res, next) => {
//     if(err) {
//         res.status(500).send("Something went wrong!!");
//     }
// })

// app.get("/getUserData", (req, res) => {
    
//     // try {
//     //     throw new Error("dvdvjjjdh");
//     //     res.send("User Data Sent");
//     // }
//     // catch (err) {
//     //     if(err) {
//     //         res.status(500).send("Some Error contact SUpport Team!!");}
//     // }

//     throw new Error("dvdvjjjdh");
//     res.send("User Data Sent");
// })

// app.use("/", (err, req, res, next) => {
//     if(err) {
//         res.status(500).send("Something went wrong!!");
//     }
// })



// app.listen(3000, ()=> {
//     console.log("Server is successfully listening on port 3000...");
// });

// Creating a new instance of the User model
app.post("/signup", async (req, res) => {
    // const user = new User({
    //     firstName: "Virat",
    //     lastName: "Kohli",
    //     email: "virat@kohli.com",
    //     password: "Virat@123"
    // });
    console.log(req.body);
    const user = new User(req.body); // Assuming the user data is sent in the request body    
    try {
        await user.save();
        res.send("User Added successfully!");
    } catch (err) {
        res.status(400).send("Error saving user:" + err.message);
    }
    
});

// Get user by email
app.get("/user", async (req, res) => {
    const userEmail = req.body.email;
    try {
        const users = await User.find({ emailId: userEmail });
        if (users.length > 0) {
            res.send(users);
        } else {
            res.status(404).send("User not found");
        }
    } catch (err) {
        res.status(400).send("Something went wrong");
    }
});

// Feed API - GET /feed - get all the users from the database
app.get("/feed", async (req, res) => {
    try {
        const users = await User.find();
        res.send(users);
    } catch (err) {
        res.status(400).send("Something went wrong");
    }
});

connectDB()
    .then(() => {
        console.log('Database connection established successfully');
        app.listen(3000, ()=> {
            console.log("Server is successfully listening on port 3000...");
        });
    })
    .catch((err) => {
        console.error("Database cannot be connected!!", err);
    })