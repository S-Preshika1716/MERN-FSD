
const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name: {type: String,required: true},
    email: {type: String,required: true,unique: true,lowercase:true,trim:true},
    password:{type:String,required:true,unique:true,select:false},
    age: {type: Number,required: true},
    role: {type: String,enum: ["USER", "ADMIN"],default: "USER"}
});

const User = mongoose.model("User", userSchema);
module.exports = User;
