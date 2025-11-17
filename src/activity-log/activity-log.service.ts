import { Injectable } from '@nestjs/common';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ActivityLog } from './entities/activity-log.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ActivityLogService {

  constructor(
    @InjectRepository(ActivityLog)
    private logRespository:Repository<ActivityLog>
  ){}

  async log(dto: CreateActivityLogDto) {
      const newLog = this.logRespository.create(dto);
      await this.logRespository.save(newLog);
      console.log(`[Activit] ${dto.actor} preformed ${dto.action}`);
  }

  findAll() {
    return this.logRespository.find({
      order:{timestamp:'DESC'}
    })
  }


   
}
