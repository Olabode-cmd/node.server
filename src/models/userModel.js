import mongoose from 'mongoose';
const { Schema } = mongoose;

const userSchema = new Schema({
    email: { 
        type: String, 
        required: [true, 'Email is required'], 
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    password: { 
        type: String, 
        required: [true, 'Password is required'], 
        minlength: [6, 'Password must be at least 6 characters long'] 
    },
    username: { 
        type: String, 
        required: [true, 'Username is required'], 
        unique: true,
        minlength: [8, 'Username must be at least 3 characters long'],
        trim: true
    },
    phoneNumber: { 
        type: String, 
        unique: true,
        match: [/^\+?[0-9]{7,15}$/, 'Phone number must be valid'] 
    },
    isAdmin: { type: Boolean, default: false },
    isStaff: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null }
}, {
    timestamps: true 
});

const User = mongoose.model('User', userSchema);
export default User;
