import { Router } from 'express';
import { createUser, findAllUsers, findUserById, loginUser, getuserByToken } from "../services/userServices.js";

const userRouter = Router();

userRouter.post('/', async (req, res) => {
  try {
    const user = await createUser(req.body); 
    res.status(201).json(user);
  } catch (error) {
    res.status(error.status || 400).json({
      message: error.message || 'Validation failed',
      errors: error.errors || error.fields || undefined
    });
  }
});

userRouter.get('/', async (req, res) => {
  try {
    const users = await findAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  }
});

userRouter.get('/me', async (req, res) => {
  try {
    const user = await getuserByToken(req); // pass req instead of res
    if (!user) {
      return res.status(401).json({ error: 'Invalid or missing token' });
    }

    res.json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

userRouter.get('/:id', async (req, res) => {
  try {
    const user = await findUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  }
});

userRouter.post('/login', async (req, res) => {
  try {
    const user = await loginUser(req.body);
    res.status(200).json(user);
  } catch (error) {
    res.status(error.status || 400).json({ message: error.message });
  }
});




export default userRouter;

