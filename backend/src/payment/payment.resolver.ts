import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { PrismaService } from '../prisma.service';
import { PaymentMethodType, CreatePaymentMethodInput } from './dto/payment.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Resolver(() => PaymentMethodType)
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentResolver {
    constructor(private prisma: PrismaService) { }

    @Query(() => [PaymentMethodType])
    @Roles('ADMIN')
    async paymentMethods() {
        return this.prisma.paymentMethod.findMany();
    }

    @Mutation(() => PaymentMethodType)
    @Roles('ADMIN')
    async addPaymentMethod(@Args('input') input: CreatePaymentMethodInput, @Context() context: any) {
        const user = context.req.user;
        return this.prisma.paymentMethod.create({
            data: {
                ...input,
                userId: user.userId,
            },
        });
    }
}
