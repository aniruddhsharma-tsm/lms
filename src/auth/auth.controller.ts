// src/auth/auth.controller.ts
import { Controller, Post, Body, ValidationPipe, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/signup.dto';

@Controller('auth') // All routes in this file will start with /auth
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get('/signup')
  fetch(){
    return this.authService.fetch();
  }

  // --- LOGIC FOR SIGNUP ROUTE ---
  @Post('/signup') // Handles POST requests to /auth/signup
  signUp(@Body(ValidationPipe) signUpDto: SignUpDto) {
    // @Body() grabs the request body
    // ValidationPipe automatically checks the body against our SignUpDto
    return this.authService.signUp(signUpDto);
  }
}