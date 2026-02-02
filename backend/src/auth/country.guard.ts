import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class CountryGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const ctx = GqlExecutionContext.create(context);
        const user = ctx.getContext().req.user;
        const args = ctx.getArgs();

        // This is a generic check. In specific resolvers, we might need more logic.
        // For now, if the input or args has a country and it doesn't match the user's country, block it.
        const resourceCountry = args.country || (args.input && args.input.country);

        if (resourceCountry && user.country !== resourceCountry) {
            throw new ForbiddenException(`Access denied. You can only operate within ${user.country}.`);
        }

        return true;
    }
}
