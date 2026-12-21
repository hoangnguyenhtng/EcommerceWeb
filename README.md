# Singitronic Ecommerce Web

Next.js ecommerce web application with TypeScript, Prisma, MySQL, multilingual UI and administration workflows.

Existing ecommerce implementation and installation guide; not a claim of authorship of all upstream assets.

[Original detailed guide](README.vi.md)

## Key features

- Product browsing, cart and order workflows described by the guide.
- Internationalization, authentication and admin interface.
- Separate server and Prisma database configuration.

## Repository structure

| Path | Purpose |
| --- | --- |
| [`app/`](app/) | Next.js pages and routes |
| [`components/`](components/) | UI components |
| [`prisma/`](prisma/) | Database schema and data setup |
| [`server/`](server/) | Backend files |
| [`DEPLOY.md`](DEPLOY.md) | Deployment notes |
| [`LICENSE`](LICENSE) | Existing license |

## Getting started

From the repository root, use an isolated development environment and the commands appropriate for your platform.

```bash
npm ci
# Set up the local database and environment using the detailed guide.
npm run dev
```

Follow deployment documentation to initialize MySQL and start supporting services. Use only test data and verify payment/authentication configuration before deployment. Retain upstream attribution and license.

## Validation and maintenance

The README describes the existing files and documentation. Runtime behavior, dependencies and deployment readiness need to be verified in the target environment before relying on this project.
