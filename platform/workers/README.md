# Platform Workers

Dedicated BullMQ + Temporal workers for background job processing and long-running workflows.

## Structure

- `src/processors/` - BullMQ job processors (notifications, webhooks, audit logs)
- `src/activities/` - Temporal activity workers (tenant provisioning, publishing workflows)

## Setup

```bash
# Install dependencies
npm install @nestjs/bullmq bullmq @temporalio/worker

# Start workers
npm run workers:dev
```

## Processors

### Notification Processor
Handles email, SMS, WhatsApp, and push notification delivery with retry logic.

### Webhook Processor  
Manages outbound webhook delivery with exponential backoff and dead-letter queues.

### Audit Processor
Processes audit log entries for cryptographic chain computation and WORM storage.

## Temporal Activities

### Tenant Provisioning
Multi-step workflow for tenant onboarding including database setup, DNS configuration, and welcome emails.

### Publishing Workflow
Handles CMS content publishing with approval gates and scheduled activation.
