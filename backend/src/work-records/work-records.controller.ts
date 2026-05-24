import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { WorkRecordsService } from './work-records.service';
import { CreateWorkRecordDto, UpdateWorkRecordDto } from './work-record.dto';

@ApiTags('work-records')
@Controller('work-records')
export class WorkRecordsController {
  constructor(private readonly service: WorkRecordsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all work records' })
  findAll(@Query('sort') sort: 'ASC' | 'DESC' = 'DESC') {
    return this.service.findAll(sort);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Post()
  create(@Body() dto: CreateWorkRecordDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateWorkRecordDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
