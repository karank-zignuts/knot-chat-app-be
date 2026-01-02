import { Request, Response } from 'express';
import { getAllUsers, getCurrentUser } from './user.service';

// Get the current user
export const getCurrentUserController = async (req: Request, res: Response) => {
    try {
        // get the user id from the request
        const userId = res.locals.user?.id;

        // get the current user from the database
        const user = await getCurrentUser({ userId: userId! });

        // return the user
        res.status(200).json({
            status: 'success',
            statusCode: 200,
            message: 'User fetched successfully',
            data: user.user,
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            statusCode: 500,
            message: 'Internal server error',
        });
    }
};

// Get all users
export const getAllUsersController = async (req: Request, res: Response) => {
    try {
        const users = await getAllUsers();

        res.status(200).json({
            status: 'success',
            statusCode: 200,
            message: 'Users fetched successfully',
            data: users,
        });
    } catch (error: any) {
        res.status(500).json({
            status: 'error',
            statusCode: 500,
            message: 'Internal server error',
        });
    }
};
