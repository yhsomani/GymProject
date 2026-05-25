# Authorization Package

Policy-Based Access Control (PBAC) package for the Conqueror Fitness Hub platform.

## Features

- **Policy Engine**: Abstract policy evaluation compatible with Casbin/OpenFGA
- **Role Management**: Hierarchical roles with inherited permissions
- **Condition Evaluation**: Attribute-based conditions for fine-grained access control
- **Default Policies**: Pre-configured roles and policies for common scenarios

## Structure

```
authorization/
├── src/
│   ├── model/          # Type definitions (Policy, Role, Subject, Resource)
│   ├── policies/       # Default policies and role definitions
│   └── client/         # Policy engine client implementation
```

## Usage

```typescript
import { PolicyEngineClient } from '@conqueror/authorization';

const engine = new PolicyEngineClient();

const result = await engine.evaluate({
  subject: {
    id: 'user-123',
    type: 'user',
    attributes: { tenantId: 'tenant-456' },
    roles: ['tenant_admin'],
  },
  action: 'write',
  resource: {
    id: 'cms-page-789',
    type: 'cms_page',
    tenantId: 'tenant-456',
    owner: 'user-123',
  },
});

console.log(result.allowed); // true or false
```

## Default Roles

- `superadmin`: Full platform access
- `tenant_owner`: Full tenant scope access
- `tenant_admin`: Administrative access
- `gym_manager`: Lead and operations management
- `cms_editor`: Content editing and publishing
- `viewer`: Read-only access
