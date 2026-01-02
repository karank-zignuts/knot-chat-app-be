import { NextFunction, Request, Response } from 'express';

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(err.message);

    res.status(500).json({
        status: 'error',
        statusCode: 500,
        message: err.message,
    });
};
