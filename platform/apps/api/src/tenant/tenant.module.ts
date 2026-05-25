import { Module } from '@nestjs/common';
import { TenantController } from './tenant.controller';
import { TenantService as TenantLegacyService } from './tenant.service';
import { TenantService } from './services/tenant.service';
import { TenantGuard } from './guards/tenant.guard';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TenantController],
  providers: [TenantService, TenantLegacyService, TenantGuard],
  exports: [TenantService, TenantGuard],
})
export class TenantModule {}
