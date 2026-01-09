
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        await prisma.$connect();
        console.log('Successfully connected to the database');
        const count = await prisma.feedback.count();
        console.log(`Current feedback count: ${count}`);
    } catch (e) {
        console.error('Connection failed', e);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main();
