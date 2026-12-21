const express = require("express")
const { validateSignUpData } = require("../utils/validation")
const User = require("../models/user")
const bcrypt = require('bcrypt')

const authRouter = express.Router()

authRouter.post("/signup", async (req, res) => {
    try {
        validateSignUpData(req)
        const { firstName, lastName, emailId, password } = req.body
        const passwordHash = await bcrypt.hash(password, 10)
        // } catch (error) {
        //     return res.status(400).send(error.message)
        // }

        // try {
        //req.body will be undefined if we don't use express.json() middleware
        //to read json data from the request body we neeed middleware express.json()
        //express.json() middleware is used to parse incoming JSON requests and put the parsed data in req.body
        const user = new User({
            firstName, lastName, emailId, password: passwordHash
        })
        await user.save()
        res.send("User signup route")
    } catch (error) {
        if (error.code === 11000 && error.keyPattern && error.keyPattern.emailId) {
            return res.status(409).send("Email address already exists")
        }
        console.error(error)
        res.status(500).send(error.message)
    }
})

authRouter.post("/login", async (req, res) => {
    try {
        const { emailId, password } = req.body
        const user = await User.findOne({ emailId: emailId })
        if (!user) {
            throw new Error("Email not present")
        } else {

        }
        const isPasswordvalid = await user.validatePassword(password)
        if (isPasswordvalid) {
            //Create a jwt token
            //hiding id inside oken and adding secret key that is password
            //secret key is imp
            //token duration time in 3rd param
            // const token = await jwt.sign({ _id: user._id }, "DEV@Tinder&790", {
            //     expiresIn: "1d"
            // })

            const token = await user.getJWT()
            //add the token to cookie and send the response back to the user
            res.cookie("token", token, {
                expires: new Date(Date.now() + 1 * 3600000)
            })
            res.send("Login successfullt")
        } else {
            throw new Error("password is not correct")
        }
    } catch (err) {
        res.status(400).send(err.message)
    }
    // res.send("User login route")
})

authRouter.post("/logout", async (req, res) => {
    res.cookie("token", null, {
        expires: new Date(Date.now())
    })
    res.send("logout successfully")
})

module.exports = authRouter;