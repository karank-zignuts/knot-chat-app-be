import express from 'express';
import { protectRoute } from '../../middlewares/auth.middleware';
import { getAllUsersController, getCurrentUserController } from './user.controller';

const router = express.Router();

// routes
router.get('/me', protectRoute, getCurrentUserController);
router.get('/all', protectRoute, getAllUsersController);

export default router;