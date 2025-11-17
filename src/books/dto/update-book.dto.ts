// src/books/dto/update-book.dto.ts
import { IsInt, IsISBN, IsOptional, IsString, Min } from 'class-validator';

// For updates, all fields are optional
export class UpdateBookDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  author?: string;

  @IsISBN()
  @IsOptional()
  isbn?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  copiesAvailable?: number;
}