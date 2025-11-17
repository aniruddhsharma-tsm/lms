import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateActivityLogDto {
    @IsString()
    @IsNotEmpty()
    actor:string;

    @IsString()
    @IsNotEmpty()
    action:string;

    @IsString()
    @IsNotEmpty()
    role:string;

    @IsString()
    @IsNotEmpty()
    entity_table:string;

    @IsOptional()
    old_data?:any;

    @IsOptional()
    new_data?:any;
}
