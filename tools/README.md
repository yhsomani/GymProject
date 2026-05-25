# Platform Tools

This directory contains development and operational tools for the platform.

## Architecture Documentation

The `architecture/` subdirectory contains:

- **ADRs/** - Architecture Decision Records
- **diagrams/** - System architecture diagrams (C4 model)
- **rfcs/** - Request for Comments documents
- **standards/** - Coding standards and guidelines

### Quick Links

- [System Overview](architecture/diagrams/system-overview.md)
- [API Design Guidelines](architecture/standards/api-design.md)
- [Database Schema](architecture/diagrams/database-schema.md)

## Scripts

The `scripts/` subdirectory contains utility scripts:

### Development Scripts

```bash
# Setup development environment
./tools/scripts/setup-dev.sh

# Run all tests
./tools/scripts/test-all.sh

# Generate API documentation
./tools/scripts/generate-docs.sh

# Database migrations
./tools/scripts/migrate.sh
./tools/scripts/rollback.sh
```

### Operational Scripts

```bash
# Backup database
./tools/scripts/backup-db.sh

# Restore database
./tools/scripts/restore-db.sh

# Health check all services
./tools/scripts/health-check.sh

# Log aggregation
./tools/scripts/aggregate-logs.sh
```

### Deployment Scripts

```bash
# Deploy to environment
./tools/scripts/deploy.sh <environment>

# Rollback deployment
./tools/scripts/rollback.sh <environment> <version>

# Scale services
./tools/scripts/scale.sh <service> <replicas>
```

## CLI Tools

Custom CLI tools for platform management:

```bash
# Install CLI
npm install -g @platform/cli

# Usage examples
platform auth login
platform tenants list
platform members invite --email user@example.com
platform webhooks create --url https://example.com/hook
platform audit export --format csv
```

## Code Generation

Tools for generating boilerplate code:

```bash
# Generate new module
./tools/scripts/generate-module.sh <module-name>

# Generate CRUD operations
./tools/scripts/generate-crud.sh <entity-name>

# Generate GraphQL resolvers
./tools/scripts/generate-graphql.sh <schema-file>
```

## Testing Utilities

```bash
# Run load tests
./tools/scripts/load-test.sh

# Generate test data
./tools/scripts/seed-data.sh

# Performance profiling
./tools/scripts/profile.sh
```
