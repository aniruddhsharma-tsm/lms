import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { UserRole } from "../enums/roles.enum";

@Entity() //THis decorator tells TYPEORM this class is a table
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true }) //No two users can have the same username 
    username: string;

    @Column() // we will store the HASHED password here
    password_hash:string;

    @Column({
        type:'simple-enum',
        enum:UserRole,
        default:UserRole.MEMBER, //New user are 'members' by default
    })
    role:UserRole;

    @Column({nullable:true}) //THis will store our Refresh Token
    hashedRefreshToken?:string
}
