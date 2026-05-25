import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Param,
  UseGuards,
  Delete,
} from '@nestjs/common';
import { AuditService } from './services/audit.service';
import { CreateAuditLogDto, QueryAuditLogDto } from './dto/audit.dto';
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
  async findAll(@Query() query: QueryAuditLogDto) {
    return this.auditService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.auditService.findOne(id);
  }

  @Get('user/:userId')
  async findByUser(@Param('userId') userId: string) {
    return this.auditService.findByUser(userId);
  }

  @Get('resource/:resource/:resourceId')
  async findByResource(
    @Param('resource') resource: string,
    @Param('resourceId') resourceId: string,
  ) {
    return this.auditService.findByResource(resource, resourceId);
  }

  @Get('tenant/:tenantId')
  async findByTenant(@Param('tenantId') tenantId: string) {
    return this.auditService.findByTenant(tenantId);
  }

  @Delete('cleanup/:days')
  async deleteOlderThan(@Param('days') days: number) {
    return this.auditService.deleteOlderThan(days);
  }
}
