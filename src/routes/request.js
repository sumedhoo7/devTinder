const express = require("express")
const { userAuth } = require("../middlewares/auth")
const requestRouter = express.Router()
const connectionRequest = require("../models/connectionRequest")
const User = require("../models/user")

requestRouter.post("/sendConnectionRequest", userAuth, (req, res) => {
    try {
        const user = req.user
        res.send(user.firstName + " sent the connection request")
    } catch (error) {
        res.status(400).send("Error: ", error.message)
    }
})

//Should only send interested or ignored request by fromUserId
//Should not send multiple request by fromUserId to same person else it will create multiple entries in db
//If fromUserId sends a request then touserid should not send request back to fromUserId
requestRouter.post("/request/send/:status/:toUserId", userAuth, async (req, res) => {
    try {
        const fromUserId = req.user._id
        const toUserId = req.params.toUserId
        const status = req.params.status

        const allowedStatus = ["ignore", "interested"]
        if (!allowedStatus.includes(status)) {
            return res.status(400).json({ message: "Invalid status type" })
        }

        //check esesting connection request

        const existingConnectionRequest = await connectionRequest.findOne({
            $or: [
                { fromUserId, toUserId },
                { fromUserId: toUserId, toUserId: fromUserId },
            ]
        });
        if (existingConnectionRequest) {
            return res.status(400).send({ message: "Connection request already send" })
        }

        //check not to send random user
        const toUser = await User.findById(toUserId)
        if (!toUser) {
            return res.status(404).send({ message: "User is not exist" })
        }

        const request = new connectionRequest({
            fromUserId,
            toUserId,
            status
        })
        const data = await request.save()
        res.json({
            message: req.user.firstName + " is " + status + " in " + toUser.firstName,
            data
        })
    } catch (error) {
        res.status(400).send("Error: " + error.message)
    }
})

module.exports = requestRouter