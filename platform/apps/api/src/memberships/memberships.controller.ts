import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { MembershipsService } from './services/memberships.service';
import { CreateMembershipDto, UpdateMembershipDto, InviteMemberDto } from './dto/membership.dto';
import { MembershipGuard } from './guards/membership.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('memberships')
@UseGuards(JwtAuthGuard)
export class MembershipsController {
  constructor(private readonly membershipsService: MembershipsService) {}

  @Post()
  async create(@Body() dto: CreateMembershipDto) {
    return this.membershipsService.create(dto);
  }

  @Post(':tenantId/invite')
  async invite(@Param('tenantId') tenantId: string, @Body() dto: InviteMemberDto) {
    return this.membershipsService.invite(dto, tenantId);
  }

  @Get('tenant/:tenantId')
  async findAllByTenant(@Param('tenantId') tenantId: string) {
    return this.membershipsService.findAllByTenant(tenantId);
  }

  @Get('user/:userId')
  async findAllByUser(@Param('userId') userId: string) {
    return this.membershipsService.findAllByUser(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.membershipsService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateMembershipDto) {
    return this.membershipsService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.membershipsService.remove(id);
  }

  @Delete(':id/hard')
  async hardDelete(@Param('id') id: string) {
    return this.membershipsService.hardDelete(id);
  }
}
