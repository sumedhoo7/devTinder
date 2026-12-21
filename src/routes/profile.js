const express = require("express")
const { randomInt } = require("crypto")
const bcrypt = require("bcrypt")
const { userAuth } = require("../middlewares/auth")
const { validateEditProfileData, validatePassword } = require("../utils/validation")
const profileRouter = express.Router()

const generatePassword = () => {
    const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz"
    const digits = "0123456789"
    const specialCharacters = "!@#$%^&*"
    const allCharacters = uppercaseLetters + lowercaseLetters + digits + specialCharacters
    const pick = (characters) => characters[randomInt(characters.length)]
    const passwordCharacters = [
        pick(uppercaseLetters),
        pick(lowercaseLetters),
        pick(digits),
        pick(specialCharacters)
    ]

    while (passwordCharacters.length < 8) {
        passwordCharacters.push(pick(allCharacters))
    }

    for (let i = passwordCharacters.length - 1; i > 0; i--) {
        const j = randomInt(i + 1)
        const character = passwordCharacters[i]
        passwordCharacters[i] = passwordCharacters[j]
        passwordCharacters[j] = character
    }

    return passwordCharacters.join("")
}

profileRouter.get("/profile/view", userAuth, async (req, res) => {
    try {
        const user = req.user
        res.send(user)
    } catch (error) {
        res.status(400).send("Error: " + error.message)
    }
})

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
    try {
        if (!validateEditProfileData(req)) {
            throw new Error("Invalid edit request")
        }
        const loggedInUser = req.user
        Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]))
        await loggedInUser.save()
        res.send("Profile was successfully updated")
    } catch (err) {
        res.status(400).send("ERROR " + err)
    }

})

profileRouter.patch("/profile/password", userAuth, async (req, res) => {
    try {
        const password = generatePassword()
        req.user.password = await bcrypt.hash(password, 10)
        await req.user.save()
        res.json({ password })
    } catch (error) {
        console.error("Error updating password:", error)
        res.status(500).json({ error: "Unable to update password" })
    }
})

profileRouter.patch("/profile/changePassword", userAuth, async (req, res) => {
    const { password } = req.body
    if (!validatePassword(password)) {
        return res.status(400).send("Password must be at least 8 characters long and contain at least one number and one special character")
    }

    try {
        req.user.password = await bcrypt.hash(password, 10)
        await req.user.save()
        res.send("Password updated successfully")
    } catch (error) {
        console.error("Error updating password:", error)
        res.status(500).send("Unable to update password")
    }
})

module.exports = profileRouter