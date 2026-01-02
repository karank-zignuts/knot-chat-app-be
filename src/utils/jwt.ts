import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET as string;

if (!JWT_SECRET) {
    throw new Error('JWT secret is not set');
}

// Generate a JWT token
export const generateToken = ({ payload }: { payload: any }): string => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' })
}

// Verify a JWT token
export const verifyToken = ({ token }: { token: string }) => {
    return jwt.verify(token, JWT_SECRET) as {
        id: string;
        email: string;
    };
}