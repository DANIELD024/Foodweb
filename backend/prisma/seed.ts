import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Clear existing data (optional but recommended for clean seed)
    try {
        await prisma.orderItem.deleteMany();
        await prisma.order.deleteMany();
        await prisma.menuItem.deleteMany();
        await prisma.restaurant.deleteMany();
        await prisma.paymentMethod.deleteMany();
        await prisma.user.deleteMany();
    } catch (e) {
        console.log('Cleanup failed or tables empty.');
    }

    // Users
    await prisma.user.create({
        data: {
            email: 'admin@india.com',
            password: hashedPassword,
            role: 'ADMIN',
            country: 'INDIA',
        },
    });

    await prisma.user.create({
        data: {
            email: 'manager@america.com',
            password: hashedPassword,
            role: 'MANAGER',
            country: 'AMERICA',
        },
    });

    await prisma.user.create({
        data: {
            email: 'member@india.com',
            password: hashedPassword,
            role: 'MEMBER',
            country: 'INDIA',
        },
    });

    // Restaurants
    await prisma.restaurant.create({
        data: {
            name: 'Spice of India',
            country: 'INDIA',
            menuItems: {
                create: [
                    { name: 'Paneer Tikka', price: 250 },
                    { name: 'Butter Chicken', price: 400 },
                ],
            },
        },
    });

    await prisma.restaurant.create({
        data: {
            name: 'Burger King US',
            country: 'AMERICA',
            menuItems: {
                create: [
                    { name: 'Whopper', price: 12 },
                    { name: 'French Fries', price: 5 },
                ],
            },
        },
    });

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
