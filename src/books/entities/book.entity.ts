import { title } from "process";
import { Column,Entity,OneToMany,PrimaryGeneratedColumn } from "typeorm";
import { Borrow } from '../../borrow/entities/borrow.entity'; // 2. Import Borrow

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

    // 3. Add the relationship
  @OneToMany(() => Borrow, (borrow) => borrow.book)
  borrows: Borrow[]; // A book can be on an array of borrow records

}

