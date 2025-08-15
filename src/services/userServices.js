import { hashPassword, checkPassword, generateAccessToken, generateRefreshToken, getUser } from "../utilities.js";
import User from "../models/userModel.js";


export async function createUser(data) {
  try {
    const hashedPassword = await hashPassword(data.password);
    console.log(hashPassword)

    const newUser = new User({
      email: data.email,
      password: hashedPassword,
      username: data.username,
      phoneNumber: data.phoneNumber,
    });

    await newUser.save();

    const userObject = newUser.toObject();
    delete userObject.password;

    return userObject;

  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = {};
      for (let field in error.errors) {
        errors[field] = error.errors[field].message;
      }
      throw { status: 400, message: "Validation failed", errors };
    }
    if (error.code === 11000) {
      throw { status: 409, message: "Duplicate field value", fields: error.keyValue };
    }
    console.log( error)
    throw { status: 500, message: "Error creating user", error };
  }
}



export async function findAllUsers() {
  const users = await User.find().select('-password');
  return users;
}

export async function findUserById(userId) {
    const user = await User.findById(userId).select('-password');
    return user;
}

export async function getuserByToken(req) {
  const authHeader = req.headers['authorization']; // lowercase in Node.js
  if (!authHeader) {
    return res.status(401).json({ error: 'Missing Authorization header' });
  }
  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Invalid Authorization header format' });
  }
  const userID = await getUser(token)
  return await User.findById(userID).select('-password');

}


export async function loginUser(data) {
  const user = await User.findOne({ email: data.email });
  if (!user) throw { status: 400, message: "Invalid email or password" };

  const isPasswordValid = await checkPassword(data.password, user.password);
  if (!isPasswordValid) throw { status: 400, message: "Invalid email or password" };

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  return { accessToken, refreshToken };
}
