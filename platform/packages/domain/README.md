# Domain Package

This package contains Domain-Driven Design (DDD) aggregates, entities, and value objects for the Conqueror Fitness Hub platform.

## Structure

```
domain/
├── tenant/           # Tenant aggregate & events
├── cms/              # CMS aggregate (CmsPage, CmsRevision, CmsBlock)
├── lead/             # Lead aggregate & events
├── membership/       # Membership aggregate & events
└── notification/     # Notification aggregate & events
```

## Usage

```typescript
import { TenantAggregate } from '@conqueror/domain/tenant';
import { LeadAggregate } from '@conqueror/domain/lead';
```

## Aggregates

Each aggregate follows DDD principles:
- Encapsulates business logic
- Maintains consistency boundaries
- Emits domain events on state changes
- Contains entity and value object definitions
