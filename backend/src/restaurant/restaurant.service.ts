import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class RestaurantService {
    constructor(private prisma: PrismaService) { }

    async findAll(country?: string) {
        return this.prisma.restaurant.findMany({
            where: country ? { country } : {},
            include: { menuItems: true },
        });
    }

    async findOne(id: string) {
        return this.prisma.restaurant.findUnique({
            where: { id },
            include: { menuItems: true },
        });
    }

    async create(data: any) {
        return this.prisma.restaurant.create({ data });
    }

    async addMenuItem(restaurantId: string, data: any) {
        return this.prisma.menuItem.create({
            data: { ...data, restaurantId },
        });
    }
}
