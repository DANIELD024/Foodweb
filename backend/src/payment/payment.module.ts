import { Module } from '@nestjs/common';
import { PaymentResolver } from './payment.resolver';
import { PrismaService } from '../prisma.service';

@Module({
    providers: [PaymentResolver, PrismaService],
})
export class PaymentModule { }
