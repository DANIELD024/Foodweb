import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { PrismaService } from '../prisma.service';
import { AuthResolver } from './auth.resolver';

@Module({
    imports: [
        PassportModule,
        JwtModule.register({
            secret: 'secret_key',
            signOptions: { expiresIn: '1d' },
        }),
    ],
    providers: [AuthService, JwtStrategy, PrismaService, AuthResolver],
    exports: [AuthService],
})
export class AuthModule { }
