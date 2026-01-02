import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

// Verify the token
export const protectRoute = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    // get the token from the cookies
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        res.status(401).json({
            status: 'failed',
            statusCode: 401,
            message: 'No token provided',
        });
        return;
    }

    try {
        // decode the token
        const decoded = verifyToken({ token }) as {
            id: string;
            email: string;
        };

        res.locals.user = {
            id: decoded.id,
            email: decoded.email,
        };

        next();
    } catch (error: any) {
        res.status(401).json({
            status: 'failed',
            statusCode: 401,
            message: error?.message || 'Invalid token',
        });
    }
};
