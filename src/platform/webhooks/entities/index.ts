export class Webhook {
  id: string;
  tenantId: string;
  name: string;
  url: string;
  events: string[];
  description?: string;
  headers?: Record<string, string>;
  status: 'active' | 'inactive';
  secret: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class WebhookDelivery {
  id: string;
  webhookId: string;
  eventId: string;
  event: string;
  payload: any;
  status: 'pending' | 'success' | 'failed' | 'retrying';
  attempts: number;
  maxAttempts: number;
  responseCode?: number;
  responseBody?: string;
  errorMessage?: string;
  deliveredAt?: Date;
  nextRetryAt?: Date;
  createdAt: Date;
}

export class WebhookEvent {
  id: string;
  tenantId: string;
  event: string;
  payload: any;
  processed: boolean;
  createdAt: Date;
}

export class WebhookSignature {
  signature: string;
  timestamp: number;
  payload: string;
}
