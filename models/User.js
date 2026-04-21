import mongoose from "mongoose";




const userSchemma = new mongoose.Schema({
    name: {
        type : String,
        required : true
    },
    email: {
        type : String,
        required: true,
        unique: true
    },
    password: {
        type : String,
        required: true,
        select: false,
        
    }
})


const User = mongoose.model('User', userSchemma)

export default User;
