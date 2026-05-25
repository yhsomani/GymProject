# Deployment Infrastructure

This directory contains all deployment configurations for the Conqueror Fitness Hub platform.

## Structure

- `k8s/` - Kubernetes manifests and Helm charts
- `terraform/` - Infrastructure as Code (AWS/GCP)
- `argo/` - ArgoCD application manifests

## Quick Start

```bash
# Deploy to development environment
kubectl apply -k deploy/k8s/overlays/dev

# Deploy with ArgoCD
argocd app create api --repo https://github.com/org/conqueror-fitness.git \
  --path deploy/k8s/overlays/dev \
  --dest-server https://kubernetes.default.svc
```
