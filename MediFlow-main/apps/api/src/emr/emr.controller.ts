import { Controller, Get, Param } from '@nestjs/common';
import { EmrService } from './emr.service';

@Controller('emr')
export class EmrController {
  constructor(private readonly emrService: EmrService) {}

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.emrService.findById(id);
  }
}
