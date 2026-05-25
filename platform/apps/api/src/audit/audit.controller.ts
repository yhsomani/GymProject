import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuditService } from './audit.service';
import { CreateAuditLogDto, AuditQueryDto } from './dto/audit.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('audit')
@UseGuards(JwtAuthGuard)
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Post()
  async create(@Body() dto: CreateAuditLogDto) {
    return this.auditService.create(dto);
  }

  @Get()
  async findAll(@Query() query: AuditQueryDto) {
    return this.auditService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.auditService.findOne(id);
  }

  @Get('resource/:resource')
  async findByResource(@Param('resource') resource: string, @Query() query: AuditQueryDto) {
    return this.auditService.findByResource(resource, query);
  }

  @Get('actor/:actorId')
  async findByActor(@Param('actorId') actorId: string, @Query() query: AuditQueryDto) {
    return this.auditService.findByActor(actorId, query);
  }

  @Get('verify/:id')
  async verifyIntegrity(@Param('id') id: string) {
    return this.auditService.verifyIntegrity(id);
  }
}
