import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { WebhooksService } from './webhooks.service';
import { PrismaModule } from '../prisma/prisma.module';
import { BullModule } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Module({
  imports: [
    PrismaModule,
    BullModule.registerQueue({
      name: 'webhooks',
    }),
  ],
  controllers: [WebhooksController],
  providers: [
    WebhooksService,
    {
      provide: 'WEBHOOKS_QUEUE',
      useFactory: () => new Queue('webhooks'),
    },
  ],
  exports: [WebhooksService],
})
export class WebhooksModule {}
