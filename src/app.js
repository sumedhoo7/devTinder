const express = require("express")
const connectDB = require("./config/database")
const app = express()
const User = require("./models/user")
const { adminAuth, userAuth } = require("./middlewares/auth")

// This will works for all the routes which are defined after this middleware
//If we gave use("/user") then this middleware will only work for the routes which are defined after this middleware and starts with /user
app.use(express.json()) //middleware to parse incoming JSON requests and put the parsed data in req.body

app.post("/signup", async (req, res) => {
    //User modal instance created of user modal
    // const user = new User({
        // firstName: "Monika",
        // lastName: "Gudadhe",
        // emailId: "monika.sb@gmail.com",
        // password: "123456",
        // age: 23,
        // gender: "Male"
    // })
    //save the user data to the database
    // await user.save()
    // res.send("User signup route")

    //req.body will be undefined if we don't use express.json() middleware
    //to read json data from the request body we neeed middleware express.json()
    //express.json() middleware is used to parse incoming JSON requests and put the parsed data in req.body
    const user = new User(req.body)
    try{
        await user.save()
        res.send("User signup route")
    } catch (error) {
        console.error("Error occurred while saving user:", error)
        res.status(500).send("Error occurred while signing up")
    }
})

app.post("/login", userAuth, async (req, res) => {
    res.send("User login route")
})  
//connect with DB first
//then only start server once connection with DB is established
connectDB()
    .then(() => {
        console.log("Database connection established successfully")
        //port is listening and server started on 3000
        app.listen(3000, () => {
            console.log("Server is successfully listening on port 3000")
        })
    })
    .catch((error) => {
        console.error("Error establishing database connection:", error)
        process.exit(1)
    })
