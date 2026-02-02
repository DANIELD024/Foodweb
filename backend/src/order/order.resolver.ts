import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { OrderService } from './order.service';
import { OrderType, CreateOrderInput } from './dto/order.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { CountryGuard } from '../auth/country.guard';
import { Roles } from '../auth/roles.decorator';

@Resolver(() => OrderType)
@UseGuards(JwtAuthGuard, RolesGuard, CountryGuard)
export class OrderResolver {
    constructor(private orderService: OrderService) { }

    @Query(() => [OrderType])
    async orders(@Context() context: any) {
        const user = context.req.user;
        if (user.role === 'ADMIN') return this.orderService.findAll();
        return this.orderService.findAll(user.userId, user.country);
    }

    @Mutation(() => OrderType)
    async placeOrder(@Args('input') input: CreateOrderInput, @Context() context: any) {
        const user = context.req.user;
        return this.orderService.create(user.userId, user.country, input);
    }

    @Mutation(() => OrderType)
    @Roles('ADMIN', 'MANAGER')
    async cancelOrder(@Args('id') id: string) {
        return this.orderService.updateStatus(id, 'CANCELLED');
    }

    @Mutation(() => OrderType)
    @Roles('ADMIN', 'MANAGER')
    async payOrder(@Args('id') id: string) {
        return this.orderService.updateStatus(id, 'PAID');
    }
}
