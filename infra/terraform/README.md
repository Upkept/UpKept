# Terraform — AWS Canada (ca-central-1)

> Minimal skeleton. Fill variables and iterate safely.

## Structure
- `providers.tf` — AWS provider (ca-central-1)
- `variables.tf` — inputs
- `network.tf` — VPC + subnets (skeleton)
- `ecr.tf` — ECR repos for web/api/worker
- `outputs.tf` — exported values

**NOTE:** Full ECS/RDS/CloudFront/WAF definitions should be added per your ops preferences; this skeleton avoids overreach and gets you started.
