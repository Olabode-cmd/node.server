import mongoose from 'mongoose';
const { Schema } = mongoose;


const userDto = new Schema({
    email: String,
    password: String,
    username: String,
    phoneNumber: String,
    isAdmin: {type: Boolean, default: false},
    isStaff: {type: Boolean, default: false},
    isActive: {type: Boolean, default: true},
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null }
})

export default userDto