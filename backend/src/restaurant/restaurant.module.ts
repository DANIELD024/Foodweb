import { Module } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { RestaurantResolver } from './restaurant.resolver';
import { PrismaService } from '../prisma.service';

@Module({
    providers: [RestaurantService, RestaurantResolver, PrismaService],
})
export class RestaurantModule { }
