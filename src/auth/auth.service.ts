// src/auth/auth.service.ts
import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { SignUpDto } from './dto/signup.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    //D.I
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async fetch(){
    const name = this.usersRepository.find();
    return name;
  }

  // --- LOGIC FOR SIGNUP ---
  async signUp(signUpDto: SignUpDto): Promise<{ message: string }> {
    const { username, password } = signUpDto;

    // 1. Check if user already exists
    const existingUser = await this.usersRepository.findOneBy({ username });
    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    // 2. Hash the password (the "blender")
    const salt = await bcrypt.genSalt();
    const password_hash = await bcrypt.hash(password, salt);

    // 3. Create new user object
    const user = this.usersRepository.create({
      username,
      password_hash,
      // 'role' will use the default 'member' from our entity
    });

    // 4. Save to database
    await this.usersRepository.save(user);

    return { message: 'User successfully created' };
  }
}