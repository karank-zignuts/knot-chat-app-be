import { EMAIL_REGEX, PASSWORD_REGEX } from '../../constants/general';
import { comparePassword, hashPassword } from '../../utils/hash';
import { generateToken } from '../../utils/jwt';
import prisma from '../../utils/prisma';

// register a new user
export const registerUser = async ({
    name,
    email,
    password,
}: {
    name: string;
    email: string;
    password: string;
}) => {
    try {
        // check if the user already exists
        const existingUser = await prisma.user.findUnique({ where: { email } });

        if (existingUser) {
            return {
                status: 'failed',
                statusCode: 409,
                message: 'User already exists',
            };
        }

        // check if fields are not empty
        if (!name || !email || !password) {
            return {
                status: 'failed',
                statusCode: 400,
                message: 'All fields are required',
            };
        }

        // check if the password is at least 8 characters long
        if (password.length < 8) {
            return {
                status: 'failed',
                statusCode: 400,
                message: 'Password must be at least 8 characters long',
            };
        }

        // check if the password matches requirements
        if (!PASSWORD_REGEX.test(password)) {
            return {
                status: 'failed',
                statusCode: 400,
                message:
                    'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
            };
        }

        // check if the email is valid
        if (!EMAIL_REGEX.test(email)) {
            return {
                status: 'failed',
                statusCode: 400,
                message: 'Invalid email address',
            };
        }

        // hash the password
        const hashedPassword = await hashPassword({ password });

        // create the user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        });

        // sign the token
        const token = generateToken({ payload: { id: user.id, email: user.email } });

        // return the user and token
        return { user: { id: user.id, name: user.name, email: user.email }, token };
    } catch (error) {
        return {
            status: 'error',
            statusCode: 500,
            message: 'Internal server error',
        };
    }
};

// Login a user
export const loginUser = async ({
    email,
    password,
}: {
    email: string;
    password: string;
}) => {
    // check if fields are not empty
    if (!email || !password) {
        return {
            status: 'failed',
            statusCode: 400,
            message: 'All fields are required',
        };
    }

    try {
        const user = await prisma.user.findUnique({ where: { email } });
        
        if (!user) {
            return {
                status: 'failed',
                statusCode: 404,
                message: 'Invalid email or password',
            };
        }

        // check if the password is correct
        const isPasswordCorrect = await comparePassword({
            password,
            hashedPassword: user.password,
        });

        if (!isPasswordCorrect) {
            return {
                status: 'failed',
                statusCode: 401,
                message: 'Invalid email or password',
            };
        }

        // sign the token
        const token = generateToken({ payload: { id: user.id, email: user.email } });

        // return the user and token
        return { user: { id: user.id, name: user.name, email: user.email }, token };
    } catch (error) {
        return {
            status: 'error',
            statusCode: 500,
            message: 'Internal server error',
        };
    }
};
