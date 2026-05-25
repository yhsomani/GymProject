import { Module } from '@nestjs/common';
import { MembershipsController } from './memberships.controller';
import { MembershipsService as MembershipsLegacyService } from './memberships.service';
import { MembershipsService } from './services/memberships.service';
import { MembershipGuard } from './guards/membership.guard';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MembershipsController],
  providers: [MembershipsService, MembershipsLegacyService, MembershipGuard],
  exports: [MembershipsService, MembershipGuard],
})
export class MembershipsModule {}
