import { Request, Response } from 'express';
import { loginUser, registerUser } from './auth.service';

// Register a new user
export const registerUserController = async (req: Request, res: Response) => {
    try {
        // get the body data
        const { name, email, password } = req.body;

        // register the user
        const response = await registerUser({ name, email, password });

        if (response.status === 'failed') {
            return res.status(response.statusCode).json({
                status: 'failed',
                statusCode: response.statusCode,
                message: response.message,
            });
        }

        res.status(201)
            .cookie('token', response.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 1000 * 60 * 60 * 24 * 30,
                sameSite: 'lax',
            })
            .json({
                status: 'success',
                statusCode: 201,
                message: 'User created successfully',
                data: {
                    user: response.user,
                    token: response.token,
                },
            });
    } catch (error: any) {
        res.status(500).json({
            status: 'error',
            statusCode: 500,
            message: error?.message || 'Internal server error',
        });
    }
};

// Login a user
export const loginUserContoller = async (req: Request, res: Response) => {
    try {
        // get the body data
        const { email, password } = req.body;

        // login the user
        const response = await loginUser({ email, password });    

        if (response.status === 'failed') {
            return res.status(response.statusCode).json({
                status: 'failed',
                statusCode: response.statusCode,
                message: response.message,
            });
        }

        res.status(200)
            .cookie('token', response.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 1000 * 60 * 60 * 24 * 30,
                sameSite: 'none',
            })
            .json({
                status: 'success',
                statusCode: 200,
                message: 'Login successful',
                data: { user: response.user, token: response.token },
            });
    } catch (error: any) {
        res.status(500).json({
            status: 'error',
            statusCode: 500,
            message: error?.message || 'Internal server error',
        });
    }
};
