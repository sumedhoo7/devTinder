const express = require("express")
const connectDB = require("./config/database")
const app = express()
// const User = require("./models/user")
// const { validateSignUpData } = require("./utils/validation")
// const bcrypt = require('bcrypt')
const cookieParser = require("cookie-parser")
// const jwt = require("jsonwebtoken")
// const { userAuth } = require("./middlewares/auth")
// This will works for all the routes which are defined after this middleware
//If we gave use("/user") then this middleware will only work for the routes which are defined after this middleware and starts with /user
app.use(express.json()) //middleware to parse incoming JSON requests and put the parsed data in req.body
app.use(cookieParser())
const authRouter = require("./routes/auth")
const profileRouter = require("./routes/profile")
const requestRouter = require("./routes/request")


app.use("/", authRouter)
app.use("/", profileRouter)
app.use("/", requestRouter)

//ad user into db
// app.post("/signup", async (req, res) => {
//     try {
//         validateSignUpData(req)
//         const { firstName, lastName, emailId, password } = req.body
//         const passwordHash = await bcrypt.hash(password, 10)
//         // } catch (error) {
//         //     return res.status(400).send(error.message)
//         // }

//         // try {
//         //req.body will be undefined if we don't use express.json() middleware
//         //to read json data from the request body we neeed middleware express.json()
//         //express.json() middleware is used to parse incoming JSON requests and put the parsed data in req.body
//         const user = new User({
//             firstName, lastName, emailId, password: passwordHash
//         })
//         await user.save()
//         res.send("User signup route")
//     } catch (error) {
//         if (error.code === 11000 && error.keyPattern && error.keyPattern.emailId) {
//             return res.status(409).send("Email address already exists")
//         }
//         console.error(error)
//         res.status(500).send(error.message)
//     }
// })

//get user by email
app.get("/user", async (req, res) => {
    try {
        const userEmail = req.body.emailId
        //if 2 same email id then mongoose will return the first one entered in the db
        //define rule that email id should be unique in the db
        const user = await User.findOne({ emailId: userEmail })
        //if no user found then return 404
        if (!user) {
            return res.status(404).send("User not found")
        } else {
            res.send(user)
        }
    } catch (error) {
        console.error("Error occurred while finding user:", error)
        res.status(500).send("Error occurred while finding user")
    }

})

//fetch all data
app.get("/feed", async (req, res) => {
    try {
        const users = await User.find({})
        res.send(users)
    } catch (error) {
        console.error("Error occurred while fetching users:", error)
        res.status(500).send("Error occurred while fetching users")
    }
})

//delete user
app.delete("/user", async (req, res) => {
    const userId = req.body.userId
    try {
        //pass directly as we dont have userId in our schema but if we had then we can use findOneAndDelete({userId: userId})
        const deletedUser = await User.findByIdAndDelete(userId)
        if (!deletedUser) {
            return res.status(404).send("User not found")
        } else {
            res.send("User deleted successfully")
        }
    } catch (error) {
        console.error("Error occurred while deleting user:", error)
        res.status(500).send("Error occurred while deleting user")
    }
})

//update user
//there is optional parameter called as returnDocument if before then old data will be returned and if after then new data will be returned
app.patch("/user", async (req, res) => {
    const userId = req.body.userId
    const updateData = req.body
    const ALLOW_UPDATES = [
        "userId",
        "photoUrl",
        "firstName",
        "lastName",
        "age",
        "gender",
        "about",
        "skills"
    ]

    const isUpdateAllowed = Object.keys(updateData).every((key) => ALLOW_UPDATES.includes(key))
    if (!isUpdateAllowed) {
        return res.status(400).send("Invalid updates")
    }
    try {
        //findByIdAndUpdate and findOneAndUpdate are similar but findByIdAndUpdate is more efficient as it uses the _id field which is indexed by default in MongoDB
        //{ new: true } option is used to return the updated document instead of the original document
        const updatedUser = await User.findByIdAndUpdate({ _id: userId }, updateData, {
            returnDocument: "after", //return the updated document instead of the original document 
            runValidators: true //run the validators defined in the schema before updating the document
        })
        if (!updatedUser) {
            return res.status(404).send("User not found")
        } else {
            res.send("User updated successfully")
        }
    } catch (error) {
        console.error("Error occurred while updating user:")
        res.status(500).send("Error occurred while updating user")
    }
})

//updateby id
app.patch("/userUpdate/:userId", async (req, res) => {
    const userId = req.params.userId
    const updateData = req.body
    const ALLOW_UPDATES = [
        "photoUrl",
        "firstName",
        "lastName",
        "age",
        "gender",
        "about",
        "skills"
    ]

    const isUpdateAllowed = Object.keys(updateData).every((key) => ALLOW_UPDATES.includes(key))
    if (!isUpdateAllowed) {
        return res.status(400).send("Invalid updates")
    }
    if (updateData.skills.length > 10) {
        return res.status(400).send("Skills should not be more than 10")
    }
    try {
        //findByIdAndUpdate and findOneAndUpdate are similar but findByIdAndUpdate is more efficient as it uses the _id field which is indexed by default in MongoDB
        //{ new: true } option is used to return the updated document instead of the original document
        const updatedUser = await User.findByIdAndUpdate({ _id: userId }, updateData, {
            returnDocument: "after", //return the updated document instead of the original document 
            runValidators: true //run the validators defined in the schema before updating the document
        })
        if (!updatedUser) {
            return res.status(404).send("User not found")
        } else {
            res.send("User updated successfully")
        }
    } catch (error) {
        console.error("Error occurred while updating user:")
        res.status(500).send("Error occurred while updating user")
    }
})

// app.post("/login", async (req, res) => {
//     try {
//         const { emailId, password } = req.body
//         const user = await User.findOne({ emailId: emailId })
//         if (!user) {
//             throw new Error("Email not present")
//         } else {

//         }
//         const isPasswordvalid = await user.validatePassword(password)
//         if (isPasswordvalid) {
//             //Create a jwt token
//             //hiding id inside oken and adding secret key that is password
//             //secret key is imp
//             //token duration time in 3rd param
//             // const token = await jwt.sign({ _id: user._id }, "DEV@Tinder&790", {
//             //     expiresIn: "1d"
//             // })

//             const token = await user.getJWT()
//             //add the token to cookie and send the response back to the user
//             res.cookie("token", token, {
//                 expires: new Date(Date.now() + 1 * 3600000)
//             })
//             res.send("Login successfullt")
//         } else {
//             throw new Error("password is not correct")
//         }
//     } catch (err) {
//         res.status(400).send(err.message)
//     }
//     // res.send("User login route")
// })

// app.post("/sendConnectionRequest", userAuth, (req, res) => {
//     try{
//         const user = req.user
//         res.send(user.firstName + " sent the connection request")
//     }catch(error){
//         res.status(400).send("Error: ", error.message)
//     }
// })

// app.get("/profile", userAuth, async (req, res) => {
//     try {
//         const user = req.user
//         res.send(user)
//     } catch (error) {
//         res.status(400).send("Error: " + error.message)
//     }
// })

//connect with DB first
//then only start server once connection with DB is established
connectDB()
    .then(() => {
        //port is listening and server started on 3000
        app.listen(3000, () => {
            console.log("Server is successfully listening on port 3000")
        })
    })
    .catch((error) => {
        console.error("Error establishing database connection:", error)
        process.exit(1)
    })
