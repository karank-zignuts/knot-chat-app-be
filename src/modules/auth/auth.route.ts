import express from 'express';
import { loginUserContoller, registerUserController } from './auth.controller';

const router = express.Router();

// routes
router.post('/register', registerUserController);
router.post('/login', loginUserContoller);

export default router;