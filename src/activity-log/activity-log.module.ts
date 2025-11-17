import { Global, Module } from '@nestjs/common';
import { ActivityLogService } from './activity-log.service';
import { ActivityLogController } from './activity-log.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActivityLog } from './entities/activity-log.entity';


@Global() 
@Module({
  imports:[TypeOrmModule.forFeature([ActivityLog])], // we are registrying the activity log inside the database using the typeorm
  controllers: [ActivityLogController],
  providers: [ActivityLogService],
  exports:[ActivityLogService]
})
export class ActivityLogModule {}
