import { Server, Socket } from 'socket.io';
import prisma from '../utils/prisma';
import { verifyToken } from '../utils/jwt';

export const registerMessageHandlers = ({
    io,
    socket,
}: {
    io: Server;
    socket: Socket;
}) => {
    
    const decoded = verifyToken({ token: socket?.handshake?.headers?.cookie?.split('token=')[1].split(';')[0] || '' })
    
    const userId = decoded?.id;   

    // Join the conversation room
    socket.on('join_conversation', (conversationId: string) => {
        socket.join(conversationId);
    });

    // Typing Start
    socket.on('typing_start', (conversationId: string) => {
        socket.to(conversationId).emit('typing_start', { userId });
    });

    // Typing Stop
    socket.on('typing_stop', (conversationId: string) => {
        socket.to(conversationId).emit('typing_stop', { userId });
    });

    // Send Message
    socket.on(
        'send_message',
        async (data: { conversationId: string; content: string }, callback) => {
            const message = await prisma.message.create({
                data: {
                    content: data.content,
                    senderId: userId,
                    conversationId: data.conversationId,
                },
                include: {
                    sender: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });

            io.to(data.conversationId).emit('new_message', { message });

            callback?.({
                success: true,
                message: 'Messsage sent successfully',
            });
        }
    );
};
