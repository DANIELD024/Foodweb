import { InputType, Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class PaymentMethodType {
    @Field() id!: string;
    @Field() userId!: string;
    @Field() type!: string;
    @Field() details!: string;
    @Field() country!: string;
}

@InputType()
export class CreatePaymentMethodInput {
    @Field() type!: string;
    @Field() details!: string;
    @Field() country!: string;
}
