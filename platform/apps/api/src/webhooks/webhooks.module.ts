import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { WebhooksService as WebhooksLegacyService } from './webhooks.service';
import { WebhooksService } from './services/webhooks.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [WebhooksController],
  providers: [WebhooksService, WebhooksLegacyService],
  exports: [WebhooksService],
})
export class WebhooksModule {}
