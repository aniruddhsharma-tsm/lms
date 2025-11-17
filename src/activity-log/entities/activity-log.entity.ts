import { json } from "stream/consumers";
import {  Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

   @Entity()
   export class ActivityLog {

    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    actor:string;
    
    @Column()
    role:string;

    @Column()
    action:string;

    @Column({type:'jsonb',nullable:true})
    old_data:any;

     @Column({type:'jsonb',nullable:true})
    new_data:any;

    @CreateDateColumn()
    timestamp:Date; 

    }
