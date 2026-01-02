import { Request, Response } from 'express';
import prisma from '../../utils/prisma';

// Get Messages
export const getMessages = async (req: Request, res: Response) => {
    const { conversationId } = req.params;
    const { cursor } = req.query;

    const messages = await prisma.message.findMany({
        where: { conversationId },
        orderBy: { createdAt: 'desc' },
        take: 20,
        skip: cursor ? 1 : 0,
        cursor: cursor ? { id: cursor as string } : undefined,
        include: {
            sender: { select: { id: true, name: true } },
        },
    });

    res.json({
        status: 'success',
        statusCode: 200,
        message: 'Messages fetched successfully',
        data: messages.reverse(),
    })
};
