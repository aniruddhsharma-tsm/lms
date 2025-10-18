import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { AuthController } from './auth.controller';

@Module({
  imports:[UsersModule],// we import because we want to take the data of user of signup controller
  providers: [AuthService], controllers: [AuthController]
})
export class AuthModule {}
