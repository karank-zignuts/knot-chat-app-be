import prisma from '../../utils/prisma';

// Get the current user
export const getCurrentUser = async ({ userId }: { userId: string }) => {
    if (!userId) {
        return {
            status: 'failed',
            statusCode: 401,
            message: 'User not found',
        };
    }

    try {
        // get the user from the database
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });

        // return the user
        return {
            user: { name: user?.name, email: user?.email },
        };
    } catch (error) {
        return {
            status: 'failed',
            statusCode: 500,
            message: 'Internal server error',
        };
    }
};

// Get all users
export const getAllUsers = async () => {
    try {
        const users = await prisma.user.findMany();

        return users;
    } catch (error: any) {
        throw new Error(error?.message || 'Failed to get all users');
    }
};
