import { Server, Socket } from "socket.io";

const onlineUsers = new Map<string, string>();

// Register presence handlers for the socket
export const registerPresenceHandlers = ({ io, socket }: { io: Server, socket: Socket }) => {
    const userId = socket.data.user?.id;

    onlineUsers.set(userId, socket.id);

    io.emit('user_online', { userId })

    socket.on('disconnect', () => {
        onlineUsers.delete(userId);
        io.emit('user_offline', {userId})
    })
}

// Get the socket ID for a user
export const getOnlineUserSocket = ({ userId }: { userId: string }) => {
    return onlineUsers.get(userId);
}