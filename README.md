# Singitronic Ecommerce Web

Next.js ecommerce web application with TypeScript, Prisma, MySQL, multilingual UI and administration workflows.

**Repository:** `singitronic-ecommerce-web`  
**Technology:** Next.js, TypeScript, React, Prisma, MySQL, NextAuth, multilingual UI  
**Visibility:** Public  

Existing ecommerce implementation and installation guide; not a claim of authorship of all upstream assets.

[Original detailed guide](README.vi.md)

## Key features

- Product browsing, cart and order workflows described by the guide.
- Internationalization, authentication and admin interface.
- Separate server and Prisma database configuration.

## Project workflow

Web UI → routes and backend → Prisma/data source → catalog, cart and administration.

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

Use the GitHub **Code** menu to copy the current clone URL, clone the repository, and open its root folder. Follow the environment and project-specific instructions below.

From the repository root, use an isolated development environment and the commands appropriate for your platform.

```bash
npm ci
# Set up the local database and environment using the detailed guide.
npm run dev
```

Follow deployment documentation to initialize MySQL and start supporting services. Use only test data and verify payment/authentication configuration before deployment. Retain upstream attribution and license.

## Verification checklist

Use documented setup and dummy data. Check build, translations, product browsing and role-protected admin routes. Use payment sandbox only; no live payment credentials.

These are recommended verification steps, not a claim that this README update executed builds, tests or device integration. Record the environment, inputs and observed results before relying on the project.

## License and attribution

See the repository's [LICENSE](LICENSE) for the terms applicable to this code. Check separately licensed dependencies and assets.
