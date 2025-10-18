import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Module({
    imports:[TypeOrmModule.forFeature([User])], //Make the user respository available in this module
    exports:[TypeOrmModule],//it is providing or sharing the database of user to other can use it.

})
export class UsersModule {}

//Generally the this MODULE  is taking the data entites class and convert it into tablur schema format UISNG the forFeature and add push into TypeOrmModule and we export it and later auth module will acces it .