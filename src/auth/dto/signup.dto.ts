// src/auth/dto/signup.dto.ts
import { IsString, MinLength } from 'class-validator';

export class SignUpDto {
  @IsString()
  @MinLength(4)
  username: string;

  @IsString()
  @MinLength(6)
  password: string;
}

//This DTO enforces that the username must be a string and at least 4 characters long, and the password must be a string and at least 6 characters long.