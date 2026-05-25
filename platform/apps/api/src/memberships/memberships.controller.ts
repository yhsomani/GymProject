import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { MembershipsService } from './memberships.service';
import { CreateMembershipPlanDto, UpdateMembershipPlanDto, CreateMemberDto, UpdateMemberDto } from './dto/memberships.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('memberships')
@UseGuards(JwtAuthGuard)
export class MembershipsController {
  constructor(private readonly membershipsService: MembershipsService) {}

  // Membership Plans
  @Post('plans')
  async createPlan(@Body() dto: CreateMembershipPlanDto) {
    return this.membershipsService.createPlan(dto);
  }

  @Get('plans')
  async findAllPlans() {
    return this.membershipsService.findAllPlans();
  }

  @Get('plans/:id')
  async findPlan(@Param('id') id: string) {
    return this.membershipsService.findPlan(id);
  }

  @Put('plans/:id')
  async updatePlan(@Param('id') id: string, @Body() dto: UpdateMembershipPlanDto) {
    return this.membershipsService.updatePlan(id, dto);
  }

  @Delete('plans/:id')
  async deletePlan(@Param('id') id: string) {
    return this.membershipsService.deletePlan(id);
  }

  // Members
  @Post('members')
  async createMember(@Body() dto: CreateMemberDto) {
    return this.membershipsService.createMember(dto);
  }

  @Get('members')
  async findAllMembers() {
    return this.membershipsService.findAllMembers();
  }

  @Get('members/:id')
  async findMember(@Param('id') id: string) {
    return this.membershipsService.findMember(id);
  }

  @Put('members/:id')
  async updateMember(@Param('id') id: string, @Body() dto: UpdateMemberDto) {
    return this.membershipsService.updateMember(id, dto);
  }

  @Delete('members/:id')
  async deleteMember(@Param('id') id: string) {
    return this.membershipsService.deleteMember(id);
  }

  @Get('members/user/:userId')
  async findMemberByUser(@Param('userId') userId: string) {
    return this.membershipsService.findMemberByUser(userId);
  }
}
