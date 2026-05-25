# Platform Workers

This directory contains background job processors and workers for asynchronous task execution.

## Architecture

The platform uses two types of workers:

1. **BullMQ Workers** - For queue-based job processing
2. **Temporal Workers** - For workflow orchestration

## BullMQ Workers

### Structure

```
workers/bullmq/
├── src/
│   ├── queues/       # Queue definitions
│   ├── processors/   # Job processors
│   ├── jobs/         # Job types and interfaces
│   └── index.ts      # Worker initialization
└── package.json
```

### Queues

- **email-queue** - Email sending jobs
- **webhook-queue** - Webhook delivery jobs
- **analytics-queue** - Analytics processing jobs
- **export-queue** - Data export jobs
- **notification-queue** - Push notification jobs

### Quick Start

```bash
# Install dependencies
cd workers/bullmq && npm install

# Start worker
npm run start

# Start with concurrency
QUEUE_CONCURRENCY=10 npm run start
```

### Example Job Processor

```typescript
import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';

@Processor('email-queue')
export class EmailProcessor {
  @Process('send-welcome-email')
  async sendWelcomeEmail(job: Job) {
    const { to, template, data } = job.data;
    // Send email logic
  }
}
```

## Temporal Workers

### Structure

```
workers/temporal/
├── src/
│   ├── workflows/    # Workflow definitions
│   ├── activities/   # Activity implementations
│   ├── workers/      # Worker configurations
│   └── index.ts      # Worker initialization
└── package.json
```

### Workflows

- **onboarding-workflow** - User onboarding process
- **billing-workflow** - Subscription and billing
- **data-processing-workflow** - ETL pipelines
- **approval-workflow** - Content approval flows

### Quick Start

```bash
# Install dependencies
cd workers/temporal && npm install

# Start worker
npm run start

# Connect to Temporal cluster
TEMPORAL_ADDRESS=localhost:7233 npm run start
```

### Example Workflow

```typescript
import { workflow } from '@temporalio/workflow';

export async function onboardingWorkflow(userId: string): Promise<void> {
  await createUserAccount(userId);
  await sendWelcomeEmail(userId);
  await setupDefaultSettings(userId);
  await trackOnboardingComplete(userId);
}
```

## Monitoring

### Metrics

Workers expose Prometheus metrics:
- `worker_jobs_processed_total` - Total jobs processed
- `worker_jobs_failed_total` - Total jobs failed
- `worker_job_duration_seconds` - Job processing duration
- `worker_queue_size` - Current queue size

### Health Checks

```bash
# Worker health endpoint
curl http://localhost:3001/health

# Queue stats
curl http://localhost:3001/queues/stats
```

## Scaling

### Horizontal Scaling

Run multiple worker instances:

```bash
# Docker Compose
docker-compose up --scale bullmq-worker=5

# Kubernetes
kubectl scale deployment bullmq-worker --replicas=5
```

### Concurrency Tuning

Adjust based on workload:

```bash
# High throughput
QUEUE_CONCURRENCY=50

# Memory intensive jobs
QUEUE_CONCURRENCY=5
```

## Error Handling

### Retry Strategy

```typescript
{
  attempts: 3,
  backoff: {
    type: 'exponential',
    delay: 1000,
  },
}
```

### Dead Letter Queue

Failed jobs after max retries are moved to DLQ:
- Review DLQ regularly
- Implement manual retry mechanisms
- Set up alerts for DLQ growth
