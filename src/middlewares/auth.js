//  const adminAuth = (req, res, next) => {
//     const token = "xyz"
//     const isAdminAuthorized = token === "xyz" ? true : false
//     if (!isAdminAuthorized) {
//         return res.status(403).send("You are not authorized to access this route")
//     } else {
//         next()
//     }
// }

//  const userAuth = (req, res, next) => {
//     const token = "xyzfdvdv"
//     const isAdminAuthorized = token === "xyz" ? true : false
//     if (!isAdminAuthorized) {
//         return res.status(403).send("You are not authorized to access this route")
//     } else {
//         next()
//     }
// }

// module.exports = {adminAuth, userAuth}

const jwt = require("jsonwebtoken")
const User = require("../models/user")

const userAuth = async (req, res, next) => {
    try {
        //Read the token from request
        const { token } = req.cookies
        if(!token){
            throw new Error("Token is not valid")
        }
        // second argument should come from env file
        //validate user
        const decodedObj = await jwt.verify(token, "DEV@Tinder&790")
        //find the user
        const { _id } = decodedObj
        const user = await User.findById(_id)
        console.log("*************************")
        console.log(user)
                console.log("*************************")
        if (!user) {
            throw new Error("User not found")
        }
        //this means next handler it will go back to app.js
        req.user = user
        next()
    } catch (err) {
        res.status(400).send("ERROR: " + err.message)
    }
}

module.exports = {
    userAuth
}
