import { InputType, Field, ObjectType, Float } from '@nestjs/graphql';

@ObjectType()
export class MenuItemType {
    @Field() id!: string;
    @Field() name!: string;
    @Field(() => Float) price!: number;
    @Field() restaurantId!: string;
}

@ObjectType()
export class RestaurantType {
    @Field() id!: string;
    @Field() name!: string;
    @Field() country!: string;
    @Field(() => [MenuItemType]) menuItems!: MenuItemType[];
}

@InputType()
export class CreateRestaurantInput {
    @Field() name!: string;
    @Field() country!: string;
}
