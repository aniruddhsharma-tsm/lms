import { Controller } from "@nestjs/common";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { UpdateBookDto } from "./update-book.dto";

export class LoggerDto {
    @IsString()
    @IsNotEmpty()
    actor:string; 

     @IsString()
    @IsNotEmpty()
    action:string; 
   
     @IsString()
    @IsNotEmpty()
    role:string;

    @IsNotEmpty()
    olddate:any; 


    @IsString()
    @IsNotEmpty()
    newdata:any; 

    @IsString()
    @IsNotEmpty()
    entity_table:string;



    @IsNotEmpty()
    timestamp:Date;


}





