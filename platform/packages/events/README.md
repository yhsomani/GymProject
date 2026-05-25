# Events Package

Domain event definitions for the Conqueror Fitness Hub platform.

## Structure

```
events/
├── src/
│   ├── tenant/       # Tenant lifecycle events
│   ├── cms/          # CMS page and revision events
│   ├── lead/         # Lead pipeline events
│   ├── membership/   # Membership lifecycle events
│   └── notification/ # Notification delivery events
```

## Usage

```typescript
import { 
  LeadSubmittedEvent, 
  LeadConvertedEvent,
  PagePublishedEvent 
} from '@conqueror/events';

// Emit events from aggregates or services
this.eventEmitter.emit(new LeadSubmittedEvent(leadId, tenantId, 'website'));
```

## Event Categories

- **Tenant Events**: Created, Activated, Suspended, Deleted, TierChanged
- **CMS Events**: PageCreated, PagePublished, RevisionCreated, RevisionApproved, RevisionRejected
- **Lead Events**: Submitted, Contacted, Qualified, Converted, Assigned, Lost
- **Membership Events**: Created, Activated, Paused, Resumed, Cancelled, Renewed, Expired
- **Notification Events**: Created, Sent, Delivered, Failed, Read
