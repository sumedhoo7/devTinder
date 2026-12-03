const mongoose = require("mongoose")

const connectDB = async() => {

        await mongoose.connect("mongodb+srv://sumedhbahatkar69_db_user:jpDreG1gGpzFY9uO@cluster0.uhtdz0o.mongodb.net/")
        console.log("Connected to MongoDB")

}



module.exports = connectDB