// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config'; // 1. Import
import { TypeOrmModule } from '@nestjs/typeorm'; // 2. Import
import { UsersModule } from './users/users.module';
import { BooksModule } from './books/books.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // 3. Load the .env file
    ConfigModule.forRoot({
      isGlobal: true, // Makes the config available everywhere
    }),

    // 4. Set up the database connection
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule], // We need config to be ready first
      inject: [ConfigService],  // Inject the ConfigService
      useFactory: (configService: ConfigService) => ({
        //useFactory is just a "smart" way of saying: "Wait until the ConfigModule is loaded, then run this function to build the database options."
        type: 'sqlite',
        database: configService.get<string>('DATABASE_FILE'), // Get name from .env
        entities: [__dirname + '/**/*.entity{.ts,.js}'], // Find our entities
        synchronize: true, // Auto-create tables (dev only!)
      }),
    }),

    UsersModule, //<-- Add this

    BooksModule, //<-- Add this

    AuthModule, //<-- Add this
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}




//MEANING OF LINES
 //3.Load the .env file
    // ConfigModule.forRoot({
    //   isGlobal:true, // Makes the congfig available everywhere
    // }),
    // //4. Set up the database connection
    // TypeOrmModule.forRootAsync({ 
    //   imports:[ConfigModule], // We need config to be ready first
    //   inject:[ConfigService], //Inject the ConfigService
    //   useFactory:(configService:ConfigService) =>({
    //     type:'sqlite',
    //     database:configService.get<string>('DATABASE_FILE'), // Get name from .env
    //     entities:[__dirname + '/**/*.entity{ts.,js}.'], //Find our entities UISNG THE RECURESIVLEY AND USING THE DIRNAME WHICH IS NODE MODULE RETURN THE ABSOULTE PATH OF CURRENT DIRECOTRY
    //     synchronize:true, // Auto- create tables for only the development purpose 




//NOTES
// 🧩 What .forRoot() Does

// It registers the database connection synchronously.

// All the config options (like host, username, password, etc.) are known at compile time.

// It’s great when your database config is static (not dependent on environment variables, external services, etc.).

// ⚙️ What .forRootAsync() Does

// forRootAsync() is used when you want to configure your TypeORM connection asynchronously, such as:

// fetching config values from environment variables,

// loading them from a ConfigService,

// or performing some async logic before creating the connection.

// It allows you to use Dependency Injection (DI) inside the config factory.