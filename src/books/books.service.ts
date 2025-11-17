// src/books/books.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
// 1. Import the gateway
import { NotificationsGateway } from '../notifications/notifications.gateway';
import { ActivityLogService } from 'src/activity-log/activity-log.service';

@Injectable()

// Checking purpose only for web socket 
export class BooksService {
  returnBook(id: number, user: any) {
    throw new Error('Method not implemented.');
  }
  borrowBook(id: number, user: any) {
    throw new Error('Method not implemented.');
  }
  //D.I. 
  constructor(
    @InjectRepository(Book)
    // 1. Inject the repository
    private booksRepository: Repository<Book>,
    // 2. Inject the gateway
    private notificationsGateway: NotificationsGateway,

    private activityLogService:ActivityLogService,
  ) {}

 async create(createBookDto: CreateBookDto,user:any): Promise<Book> {
    const book = this.booksRepository.create(createBookDto);
    const newBook = await this.booksRepository.save(book);
    // gateway will open
    this.notificationsGateway.sendNewBookNotification(newBook);

    let obj = {
      actor:user.username,
      role:user.role,
      action:'CREATE_BOOK',
      entity_table:'book',
      old_data:null,
      new_data:newBook,
    }
    await this.activityLogService.log(obj);

    return newBook;
  }

  findAll(): Promise<Book[]> {
    return this.booksRepository.find();
  }

  async findOne(id: number): Promise<Book> {
    const book = await this.booksRepository.findOneBy({ id });
    if (!book) {
      throw new NotFoundException(`Book with ID #${id} not found`);
    }
    return book;
  }

  async update(id: number, updateBookDto: UpdateBookDto, user:any): Promise<Book> {
    const oldBook = await this.booksRepository.findOneBy({id});

    if(!oldBook) throw new NotFoundException(`Book # ${id} not found`);

    const book = await this.booksRepository.preload({
      id: id,
      ...updateBookDto,
    });
    if (!book) {
      throw new NotFoundException(`Book with ID #${id} not found`);
    }
    const newBook = await this.booksRepository.save(book);

    await this.activityLogService.log({
      actor:user.username,
      role:user.role,
      action:'UPDATE_BOOK',
      entity_table:'book',
      old_data:oldBook,
      new_data:newBook,
    })
    return newBook;
  }

  async remove(id: number,user:any): Promise<{ message: string }> {
    const book = await this.findOne(id); // Use findOne to throw error if not found
    if(!book) throw new NotFoundException(`Book id ${id} is not found`)
      
    await this.booksRepository.remove(book);
    const obj ={
      actor:user.username,
      role:user.role,
      action:'DELETE_BOOK',
      entity_table:'book',
      old_data:book,
      new_data:null,
    }
    await this.activityLogService.log(obj);
    return { message: `Book with ID #${id} deleted` };
  }
}