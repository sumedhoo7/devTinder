const express = require("express")
const connectDB = require("./config/database")
const app = express()
const User = require("./models/user")
const { adminAuth, userAuth } = require("./middlewares/auth")


app.post("/signup", async (req, res) => {
    //User modal instance created of user modal
    const user = new User({
        firstName: "Monika",
        lastName: "Gudadhe",
        emailId: "monika.sb@gmail.com",
        password: "123456",
        age: 23,
        gender: "Male"
    })
    //save the user data to the database
    await user.save()
    res.send("User signup route")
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
