import { Request, Response } from 'express';
import {
    createConversation,
    getUserConversations,
} from './conversation.service';

// Create a new conversation
export const createConversationController = async (
    req: Request,
    res: Response
) => {
    try {
        const { memberIds, isGroup, title } = req.body;
        const userId = res.locals.user?.id;

        const conversation = await createConversation({
            userId,
            memberIds,
            isGroup,
            title,
        });

        res.status(201).json({
            status: 'success',
            message: 'Conversation created successfully',
            data: conversation,
        });
    } catch (error: any) {
        res.status(500).json({
            status: 'error',
            message: error?.message || 'Failed to create conversation',
        });
    }
};

// Get user conversations
export const getUserConversationsController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = res.locals.user?.id;
        const conversations = await getUserConversations({ userId });

        res.status(200).json({
            status: 'success',
            message: 'User conversations fetched successfully',
            data: conversations,
        });
    } catch (error: any) {
        res.status(500).json({
            status: 'error',
            message: error?.message || 'Failed to get user conversations',
        });
    }
};
