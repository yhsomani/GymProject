import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { WebhooksService } from './services/webhooks.service';
import { CreateWebhookDto, UpdateWebhookDto, TestWebhookDto, WebhookEvent } from './dto/webhook.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('webhooks')
@UseGuards(JwtAuthGuard)
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post()
  async create(@Body() dto: CreateWebhookDto) {
    return this.webhooksService.create(dto);
  }

  @Get('tenant/:tenantId')
  async findAllByTenant(@Param('tenantId') tenantId: string) {
    return this.webhooksService.findAllByTenant(tenantId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.webhooksService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateWebhookDto) {
    return this.webhooksService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.webhooksService.remove(id);
  }

  @Post('trigger')
  async trigger(
    @Query('event') event: WebhookEvent,
    @Body() payload: Record<string, any>,
    @Query('tenantId') tenantId: string,
  ) {
    return this.webhooksService.trigger(event, payload, tenantId);
  }

  @Get(':webhookId/deliveries')
  async getDeliveries(@Param('webhookId') webhookId: string) {
    return this.webhooksService.getDeliveries(webhookId);
  }

  @Post('deliveries/:deliveryId/redeliver')
  async redeliver(@Param('deliveryId') deliveryId: string) {
    return this.webhooksService.redeliver(deliveryId);
  }
}
