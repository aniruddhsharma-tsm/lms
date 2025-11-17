import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { BorrowModule } from '../borrow/borrow.module';
import { NotificationsModule } from '../notifications/notifications.module'; // 1. Import NotificationsModule

@Module({
    imports:[TypeOrmModule.forFeature([Book]),
    forwardRef(()=>BorrowModule), //2. ADD IT HERE
    //forwardRef is used to handle circular dependencies
    // it allows modules to reference each other without causing import errors
    // In this case, BooksModule imports BorrowModule, and BorrowModule imports BooksModule 
    // so we use forwardRef in both places
    //MEAINNG: WE ARE TELLING TO NESTJS CREATE THE REFERENCE OF THAT MODULE  WHICH BREAK THE CIRCULAR DEPENDENCY FIRST AND WE PROMISE THAT THE MODULE WILL BE DEFINED LATER 
    
    NotificationsModule // 2. Add NotificationsModule here to use the gateway
],
    providers: [BooksService],
    controllers: [BooksController],
    exports:[TypeOrmModule],  // Export the BorrowService so we can use in controllers of other modules and services
})
export class BooksModule {}
