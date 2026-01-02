import app from './app';
import http from 'http';
import { initSocket } from './socket';

const PORT = process.env.PORT || 4000;

const server = http.createServer(app);

initSocket({ server });

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});
