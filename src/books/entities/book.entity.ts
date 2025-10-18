import { title } from "process";
import { Column,Entity,PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Book{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    title:string;

    @Column()
    author:string;

    @Column({unique:true})
    isbn:string; //INTERNATIONAL STANDARD BOOK NUMBER

    @Column({type:'int', default:1})
    copiesAvailable:number;

}

