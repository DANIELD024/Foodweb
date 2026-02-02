import { InputType, Field, ObjectType, Float, Int } from '@nestjs/graphql';

@InputType()
export class OrderItemInput {
    @Field() menuItemId!: string;
    @Field(() => Int) quantity!: number;
}

@InputType()
export class CreateOrderInput {
    @Field() restaurantId!: string;
    @Field(() => [OrderItemInput]) items!: OrderItemInput[];
}

@ObjectType()
export class OrderType {
    @Field() id!: string;
    @Field() userId!: string;
    @Field() restaurantId!: string;
    @Field() status!: string;
    @Field(() => Float) total!: number;
    @Field() country!: string;
}
