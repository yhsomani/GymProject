# ArgoCD Deployment Configuration

This directory contains ArgoCD application definitions for GitOps-based deployments.

## Structure

- `applications/` - ArgoCD Application resources
- `applicationsets/` - ApplicationSet definitions for multi-environment
- `projects/` - ArgoCD Project definitions
- `clusters/` - Cluster configurations

## Quick Start

```bash
# Install ArgoCD CLI
brew install argocd

# Login to ArgoCD
argocd login <argo-server>

# Sync application
argocd app sync platform-api

# Get app status
argocd app get platform-api
```

## Applications

### Platform API
Main NestJS API application with automatic sync.

### Workers
Background job processors (BullMQ + Temporal).

### Databases
Stateful applications with manual sync approval.

## Sync Policies

```yaml
syncPolicy:
  automated:
    prune: true
    selfHeal: true
    allowEmpty: false
  syncOptions:
    - CreateNamespace=true
    - PrunePropagationPolicy=foreground
    - PruneLast=true
```

## Health Checks

Custom health checks are configured for:
- Deployments (ready replicas)
- StatefulSets (ready replicas)
- Jobs (completed status)
- Pods (running status)

## Notifications

ArgoCD notifications are configured for:
- Slack alerts on sync failures
- Email notifications for critical issues
- Webhook integrations

## RBAC

Access control is managed through ArgoCD projects:
- `platform-dev` - Development environment access
- `platform-staging` - Staging environment access  
- `platform-prod` - Production (admin only)
