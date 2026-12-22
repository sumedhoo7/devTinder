const mongoose = require("mongoose")
const validator = require("validator") //validator is a library to validate email, url, etc. We can use it to validate email id in the schema
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')
//if require is true means its manditory to fill that field otherwise it wont save data into db
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        index: true,
        minLength: 3, //minimum length for firstName is 3
        maxLength: 50, //maximum length for firstName is 50
    },
    lastName: {
        type: String,
    },
    //should be unique, it will not insert same email id to db
    emailId: {
        type: String,
        validate: {
            validator: function (value) {
                return validator.isEmail(value) //validate email id using validator library
            },
            message: "Please enter a valid email address"
        },
        required: true,
        unique: true,
        lowercase: true, //converts the email to lowercase before saving it to the database
        trim: true, //removes any whitespace from the beginning and end of the string
    },
    password: {
        type: String,
        required: true,
        trim: true, //removes any whitespace from the beginning and end of the string
    },
    age: {
        type: Number,
        min: 18, //minimum value for age is 18
    },
    gender: {
        type: String,
        //This will will work only with ost but if value is already in db and addedstring "123" in gender then this will wsave in db
        // Check method in patch api as there are 2 ways in moongose to find id. We need to run validators(bydefault off) here 
        validate: {
            validator: function (value) {
                return ["male", "female", "other"].includes(value.toLowerCase())
            },
            message: "Please enter a valid gender"
        }
    },
    photoUrl: {
        type: String,
        default: "images.jfif" //default value for photoUrl is "images.jfif"
    },
    //adding some default values to the schema
    about: {
        type: String,
        default: "No information provided"
    },
    //Empty array of strings to store the list of skills
    //whwnever we passes an array of strings to the skills field, it will be stored as an array with empty space in the mongoDB
    //we are not passing about in object but stilll it will store with default value. Thats how we are passing default value if user is not entering any value
    //     "firstName": "panchayat",
    //     "lastName": "test",
    //     "password": "123456",
    //     "emailId":"golibahatkar123.sb@gmail.com"
    // }
    skills: {
        type: [String]
    }
    // we can create a new datatype as well but in monodb its not req aas mongodb 
    //giving this feature by default and will create createdAt and updated datedAt fields in the db. 
    //So we can use timestamps option in the schema to create these fields automatically
}, { timestamps: true }) //timestamps will automatically add createdAt and updatedAt fields to the schema;


//dont use it as arror function
//this keyword dont work in arrow function
userSchema.methods.getJWT = async function () {
    //it will represent that particular instance and here it is userschema
    const user = this
    const token = await jwt.sign({ _id: user._id }, "DEV@Tinder&790", {
        expiresIn: "1d"
    })
    return token
}

userSchema.methods.validatePassword = async function (passwordInputByUser) {
    const user = this
    const passwordHash = user.password

    const isPasswordValid = await bcrypt.compare(
        passwordInputByUser,
        passwordHash
    )
    return isPasswordValid;
}

// const User = mongoose.model("User", userSchema)

module.exports = mongoose.model("User", userSchema)