import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EmrController } from './emr.controller';
import { EmrService } from './emr.service';
import { EmrDraft, EmrDraftSchema } from './emr.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: EmrDraft.name, schema: EmrDraftSchema }])],
  controllers: [EmrController],
  providers: [EmrService],
  exports: [EmrService],
})
export class EmrModule {}
