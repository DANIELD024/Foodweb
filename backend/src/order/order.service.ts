import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class OrderService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, country: string, data: any) {
        let total = 0;
        const items = await Promise.all(data.items.map(async (item: any) => {
            const menuItem = await this.prisma.menuItem.findUnique({ where: { id: item.menuItemId } });
            total += (menuItem?.price || 0) * item.quantity;
            return {
                menuItemId: item.menuItemId,
                quantity: item.quantity,
            };
        }));

        return this.prisma.order.create({
            data: {
                userId,
                restaurantId: data.restaurantId,
                total,
                status: 'PENDING',
                country,
                orderItems: {
                    create: items,
                },
            },
        });
    }

    async findAll(userId?: string, country?: string) {
        return this.prisma.order.findMany({
            where: {
                ...(userId && { userId }),
                ...(country && { country }),
            },
        });
    }

    async updateStatus(id: string, status: string) {
        return this.prisma.order.update({
            where: { id },
            data: { status },
        });
    }
}
