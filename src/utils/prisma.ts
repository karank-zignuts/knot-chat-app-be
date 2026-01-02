import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";

const prisma = new PrismaClient({
    datasourceUrl: process.env.DATABASE_URL,
});

// console error and disconnect if prisma is not connected
prisma
    .$connect()
    .then(() => {
        console.log('Prisma connected successfully');
    })
    .catch((err: Error) => {
        console.error(err);
        prisma
            .$disconnect()
            .then(() => {
                console.log('Prisma disconnected successfully');
            })
            .catch((err: Error) => {
                console.error(err);
            });
    });

export default prisma;
