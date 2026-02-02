import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { RestaurantService } from './restaurant.service';
import { RestaurantType, CreateRestaurantInput } from './dto/restaurant.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { CountryGuard } from '../auth/country.guard';
import { Roles } from '../auth/roles.decorator';

@Resolver(() => RestaurantType)
@UseGuards(JwtAuthGuard, RolesGuard, CountryGuard)
export class RestaurantResolver {
    constructor(private restaurantService: RestaurantService) { }

    @Query(() => [RestaurantType])
    async restaurants(@Args('country', { nullable: true }) country?: string) {
        return this.restaurantService.findAll(country);
    }

    @Query(() => RestaurantType)
    async restaurant(@Args('id') id: string) {
        return this.restaurantService.findOne(id);
    }

    @Mutation(() => RestaurantType)
    @Roles('ADMIN')
    async createRestaurant(@Args('input') input: CreateRestaurantInput) {
        return this.restaurantService.create(input);
    }
}
