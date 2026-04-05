import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({
    googleId:String,
    name:String,
    email:String,
    picture:String
})

export default mongoose.model("User",UserSchema)