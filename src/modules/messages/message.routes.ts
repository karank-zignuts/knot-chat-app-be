import express from 'express';
import { getMessages } from './message.controller';
import { protectRoute } from '../../middlewares/auth.middleware';

const router = express.Router();

// Get Message
router.get('/get/:conersationId', protectRoute, getMessages);

export default router;