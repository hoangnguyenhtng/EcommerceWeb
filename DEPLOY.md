# Singitronic E-Commerce — Deployment Guide

## Architecture

| Service | Platform | Port |
|---------|----------|------|
| Frontend (Next.js 15) | Vercel | 3000 |
| API (Express + Prisma) | Railway / Render | 3001 |
| Database | PlanetScale / Railway MySQL | 3306 |

## 1. Database (PlanetScale or Railway MySQL)

1. Create a MySQL database
2. Copy connection string to `DATABASE_URL`
3. Run migrations:
   ```bash
   npx prisma db push
   npx prisma generate
   ```

## 2. API Server (Railway)

1. Create new project from `server/` folder
2. Set environment variables:
   - `DATABASE_URL`
   - `PORT=3001`
3. Deploy — Railway runs `node app.js`
4. Note the public URL (e.g. `https://your-api.railway.app`)

## 3. Frontend (Vercel)

1. Import GitHub repo to Vercel
2. Set root directory to project root
3. Environment variables:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | MySQL connection string |
| `AUTH_SECRET` | Random 32+ char secret |
| `AUTH_URL` | `https://your-app.vercel.app` |
| `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` |
| `NEXT_PUBLIC_API_URL` | Railway API URL |
| `STRIPE_SECRET_KEY` | From Stripe dashboard |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | From Stripe dashboard |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `VNPAY_TMN_CODE` | VNPay sandbox TMN code |
| `VNPAY_HASH_SECRET` | VNPay hash secret |

4. Deploy

## 4. Stripe Webhook

1. Stripe Dashboard → Webhooks → Add endpoint
2. URL: `https://your-app.vercel.app/api/webhooks/stripe`
3. Events: `checkout.session.completed`
4. Copy signing secret to `STRIPE_WEBHOOK_SECRET`

## 5. VNPay

1. Register at [sandbox.vnpayment.vn](https://sandbox.vnpayment.vn)
2. Set return URL: `https://your-app.vercel.app/api/payments/vnpay/return`
3. Add `VNPAY_TMN_CODE` and `VNPAY_HASH_SECRET`

## Local Development

```bash
# Terminal 1 — API
cd server && npm install && node app.js

# Terminal 2 — Frontend
cp .env.example .env
npm install
npx prisma generate
npm run dev
```

- Frontend: http://localhost:3000
- API: http://localhost:3001
- Default locale: Vietnamese (`vi`), English at `/en`

## Payment Methods

| Method | Env required | Flow |
|--------|-------------|------|
| COD | None | Order created immediately |
| Stripe | `STRIPE_*` keys | Redirect to Stripe Checkout |
| VNPay | `VNPAY_*` keys | Redirect to VNPay sandbox |

## Tech Stack

- Next.js 15 + React 19
- Auth.js v5 (next-auth beta)
- next-intl (vi/en)
- Prisma 6 + MySQL
- Stripe + VNPay
- Tailwind CSS 3.4 + daisyUI 4
