import { Socket } from 'socket.io';
import { verifyToken } from '../utils/jwt';

export const authenticateSocket = (
    socket: Socket,
    next: (err?: Error) => void
) => {
    try {
        const token =
            socket.handshake.auth.token ||
            socket.handshake.headers.authorization?.split(' ')[1];

        if (!token) {
            return next(new Error('Not authenticated'));
        }

        const decoded = verifyToken(token);

        socket.data.user = {
            id: decoded.id,
            email: decoded.email,
        };

        next();
    } catch (error: any) {
        return next(new Error(error?.message || 'Invalid token'));
    }
};
