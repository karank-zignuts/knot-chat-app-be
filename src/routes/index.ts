import express from 'express';
import testRoutes from '../modules/test/test.route';
import authRoutes from '../modules/auth/auth.route';
import userRoutes from '../modules/user/user.route';
import conversationRoutes from '../modules/conversation/conversation.route';
import messageRoutes from '../modules/messages/message.routes';

const router = express.Router();

// Test routes
router.use('/test', testRoutes);

// Auth routes
router.use('/auth', authRoutes);

// User routes
router.use('/user', userRoutes)

// Conversation routes
router.use('/conversation', conversationRoutes);

// Message routes
router.use('/message', messageRoutes);

export default router;