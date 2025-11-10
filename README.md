# UpKept — MVP Monorepo

Production-ready scaffold for the UpKept marketplace (Phase 1: BC/AB). Includes:
- **apps/web** – Next.js 16 + Tailwind marketing & portals (Client, Contractor, Admin).
- **apps/api** – NestJS API skeleton ready for Escrow.com, Stripe Billing, Cognito.
- **apps/worker** – Background jobs placeholder.
- **infra/terraform** – AWS Canada (ca-central-1) skeleton for ECS, RDS, S3, CloudFront, WAF (fill variables).
- **.github/workflows** – CI (build/lint/test) + sample AWS deploy pipeline.

> Data residency: Canada (ca-central-1). Escrow: Escrow.com. Support: Zendesk. Analytics: Plausible.

## Quick start (local)
```bash
# Prereqs: Node 20+, pnpm 9+, Docker (optional), Terraform (optional)
corepack enable
pnpm i
# Web (Next.js)
pnpm -C apps/web dev
# API (NestJS, dev mode)
pnpm -C apps/api start:dev
```

## Environment variables
Copy `.env.example` to `.env` in each app and fill in values.

### apps/web
- `NEXT_PUBLIC_REGION=ca-central-1`
- `NEXT_PUBLIC_ZENDESK_KEY=<zendesk-web-widget-key>`
- `NEXT_PUBLIC_APP_URL=http://localhost:3000`

### apps/api
- `NODE_ENV=development`
- `PORT=4000`
- `DATABASE_URL=postgres://postgres:postgres@localhost:5432/upkept`
- `AWS_REGION=ca-central-1`
- `COGNITO_JWKS_URI=<https://cognito-idp.ca-central-1.amazonaws.com/<poolId>/.well-known/jwks.json>`
- `ESCROW_API_KEY=<escrow.com key>`
- `STRIPE_SECRET_KEY=<sk_live_or_test>`
- `STRIPE_WEBHOOK_SECRET=<whsec_...>`

## Deploy (outline)
1. Provision AWS with Terraform in `infra/terraform` (ECS Fargate, RDS Aurora Postgres, S3, CloudFront, WAF, Cognito).
2. Create ECR repos `upkept-web`, `upkept-api`, `upkept-worker`.
3. Add GitHub secrets for AWS creds, ECR, and Terraform backend if used.
4. Push to `main` – CI builds images and (optionally) deploys to ECS using the provided workflow (fill placeholders).

## Repo layout
```
apps/
  web/            # Next.js 16 app (marketing + portals + Kee chatbot)
  api/            # NestJS API (skeleton, controllers & webhooks stubs)
  worker/         # background worker placeholder
infra/
  terraform/      # AWS ca-central-1 skeleton modules
.github/
  workflows/      # CI and sample deploy
```
