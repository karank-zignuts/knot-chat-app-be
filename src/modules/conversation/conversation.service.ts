import prisma from '../../utils/prisma';

// Create a new conversation
export const createConversation = async ({
    userId,
    memberIds,
    isGroup,
    title,
}: {
    userId: string;
    memberIds: string[];
    isGroup: boolean;
    title?: string;
}) => {
    try {
        // Collect all user IDs to validate (current user + members)
        const allUserIds = [userId, ...memberIds];

        // Verify all users exist
        const existingUsers = await prisma.user.findMany({
            where: { id: { in: allUserIds } },
            select: { id: true },
        });

        const existingUserIds = new Set(existingUsers.map((u) => u.id));
        const invalidUserIds = allUserIds.filter(
            (id) => !existingUserIds.has(id)
        );

        if (invalidUserIds.length > 0) {
            throw new Error(`User(s) not found: ${invalidUserIds.join(', ')}`);
        }

        const conversation = await prisma.conversation.create({
            data: {
                isGroup,
                title,
                members: {
                    create: [
                        { userId },
                        ...memberIds.map((id) => ({ userId: id })),
                    ],
                },
            },
            include: {
                members: { include: { user: true } },
            },
        });

        return {
            conversation: {
                ...conversation,
                members: [
                    ...conversation.members.map((member) => {
                        return {
                            ...member,
                            user: {
                                name: member.user.name,
                                email: member.user.email,
                            },
                        };
                    }),
                ],
            },
        };
    } catch (error: any) {
        throw new Error(error?.message || 'Failed to create conversation');
    }
};

// Get user conversations
export const getUserConversations = async ({ userId }: { userId: string }) => {
    try {
        return prisma.conversation.findMany({
            where: {
                members: {
                    some: {
                        userId,
                    },
                },
            },
            include: {
                members: { include: { user: true } },
                messages: {
                    orderBy: {
                        createdAt: 'desc',
                    },
                    take: 1,
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    } catch (error: any) {
        throw new Error(error?.message || 'Failed to get user conversations');
    }
};
