const validator = require('validator')

const validatePassword = (password) => {
    return typeof password === "string"
        && password.length >= 8
        && /\d/.test(password)
        && /[^A-Za-z0-9\s]/.test(password)
}

const validateSignUpData = (req) => {
    const { firstName, lastName, emailId, password } = req.body
    if (!firstName || !lastName) {
        throw new Error("First name and last name are required and not valid")
    }
    else if (!validator.isEmail(emailId)) {
        throw new Error("Please enter a valid email address")
    }
    else if (!validator.isStrongPassword(password)) {
        throw new Error("Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character")
    }
    // else if (firstName.length < 3 || firstName.length > 50) {
    //     throw new Error("First name should be at least 3 characters long and not exceed 50 characters")
    // }
}

const validateEditProfileData = (req) => {
    const allowEditFields = ["firstName", "lastName", "emailId", "photoUrl", "gender", "age", "about", "skills"]
    const isEditAllowed = Object.keys(req.body).every(field => allowEditFields.includes(field))
    return isEditAllowed
}

module.exports = {
    validateSignUpData,
    validateEditProfileData,
    validatePassword
}