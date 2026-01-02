import express from 'express';
import { createConversationController, getUserConversationsController } from './conversation.controller';
import { protectRoute } from '../../middlewares/auth.middleware';

const router = express.Router();

// Create a new conversation
router.post('/create', protectRoute, createConversationController);

// Get user conversations
router.get('/all', protectRoute, getUserConversationsController);

export default router;