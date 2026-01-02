import express from 'express';
import prisma from '../../utils/prisma';

const router = express.Router();

// To Test the server
router.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is Healthy' });
});

// To Test the database connection
router.get('/db', async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json({
            status: 'ok',
            message: 'Database is Connected',
            data: users,
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Database is not Connected',
        });
    }
});

export default router;
