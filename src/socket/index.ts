import http from 'http';
import { Server } from 'socket.io';
import { authenticateSocket } from './auth.socket';
import { registerMessageHandlers } from './message.socket';
import { registerPresenceHandlers } from './presence.socket';

export const initSocket = ({ server }: { server: http.Server }) => {
    const io = new Server(server, {
        cors: {
            origin: true,
            credentials: true
        }
    });

    io.use(authenticateSocket)

    io.on('connection', socket => {
        registerMessageHandlers({ io, socket });
        registerPresenceHandlers({ io, socket });
    });

    return io;
}