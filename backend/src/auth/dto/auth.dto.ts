import { InputType, Field, ObjectType } from '@nestjs/graphql';

@InputType()
export class LoginInput {
    @Field() email!: string;
    @Field() password!: string;
}

@InputType()
export class SignupInput {
    @Field() email!: string;
    @Field() password!: string;
    @Field() role!: string;
    @Field() country!: string;
}

@ObjectType()
export class UserType {
    @Field() id!: string;
    @Field() email!: string;
    @Field() role!: string;
    @Field() country!: string;
}

@ObjectType()
export class AuthResponse {
    @Field() access_token!: string;
    @Field(() => UserType) user!: UserType;
}
