// src/books/dto/create-book.dto.ts
import { IsInt, IsISBN, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  author: string;

  // @IsISBN() THIS IS VERY DANGERNOUS VALIDATOR FOR PIPE AS WELL.
  @IsNotEmpty()
  isbn: string;

  @IsInt()
  @Min(0)
  copiesAvailable: number;
}