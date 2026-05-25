# Kubernetes Deployment Configuration
# This directory contains Kubernetes manifests for deploying the platform

## Structure

- `base/` - Base configurations shared across environments
- `overlays/` - Environment-specific overlays (dev, staging, production)
- `charts/` - Helm charts for complex deployments

## Quick Start

```bash
# Deploy to development
kubectl apply -k overlays/dev

# Deploy to production
kubectl apply -k overlays/prod
```

## Components

1. **API Service** - Main NestJS API
2. **Workers** - Background job processors (BullMQ + Temporal)
3. **Database** - PostgreSQL stateful set
4. **Redis** - Cache and message broker
5. **Ingress** - Traffic routing and SSL termination

## Secrets Management

Use sealed-secrets or external-secrets for managing sensitive data:

```bash
# Create sealed secret
kubeseal --format yaml < secret.yaml > sealed-secret.yaml
```

## Monitoring

- Prometheus metrics endpoint: `/metrics`
- Health checks: `/health`, `/ready`
- Logging: Structured JSON logs to stdout
