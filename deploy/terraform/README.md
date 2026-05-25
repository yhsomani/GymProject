# Terraform Infrastructure as Code

This directory contains Terraform configurations for provisioning cloud infrastructure.

## Structure

- `modules/` - Reusable Terraform modules
- `environments/` - Environment-specific configurations
  - `dev/`
  - `staging/`
  - `production/`

## Prerequisites

- Terraform >= 1.5.0
- AWS CLI configured with appropriate credentials
- Remote state backend (S3 + DynamoDB)

## Quick Start

```bash
# Initialize Terraform
terraform init

# Format and validate
terraform fmt
terraform validate

# Plan changes
terraform plan -var-file=environments/dev.tfvars

# Apply changes
terraform apply -var-file=environments/dev.tfvars
```

## Modules

### VPC Module
Creates VPC with public/private subnets, NAT gateways, and routing.

### EKS Module
Provisions Kubernetes cluster with node groups.

### RDS Module
Sets up managed PostgreSQL database.

### ElastiCache Module
Deploys Redis cluster for caching.

### S3 Module
Creates storage buckets with lifecycle policies.

## State Management

Remote state is stored in S3 with DynamoDB locking:

```hcl
terraform {
  backend "s3" {
    bucket = "platform-terraform-state"
    key    = "infrastructure/terraform.tfstate"
    region = "us-east-1"
    
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}
```

## Outputs

After applying, important outputs include:
- VPC ID
- EKS cluster endpoint
- RDS endpoint
- Redis endpoint
- S3 bucket names
