import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

// Hash the password
export const hashPassword = async ({ password }: { password: string }) => {
    return await bcrypt.hash(password, SALT_ROUNDS);
}

// Compare the password
export const comparePassword = async ({ password, hashedPassword }: { password: string, hashedPassword: string }) => {
    return await bcrypt.compare(password, hashedPassword)
}