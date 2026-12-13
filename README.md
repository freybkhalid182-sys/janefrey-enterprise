# Janefrey Enterprise — Marketplace starter

A bilingual Swahili/English food and drinks marketplace starter.

## What's included
- `client/`: React + Vite responsive storefront prototype.
- `server/`: Express API with PostgreSQL.
- Customer and seller registration/login (password hashes, JWT).
- Seller approval by admin before seller can list products.
- Public product search/listing and seller product creation/update.
- Customer order creation with stock checks and a 10% configurable commission calculation.
- Admin seller approval, dashboard summary, and order status management.
- Customers, sellers, and admins can view their relevant orders; order details include purchased items.
- PostgreSQL schema and Docker Compose database.

## Requirements
- Node.js 18+
- npm
- Docker Desktop (recommended for local PostgreSQL)

## Setup
1. Start PostgreSQL:
   ```bash
   docker compose up -d db
   ```
2. Configure the API:
   ```bash
   cp server/.env.example server/.env
   ```
   Change `JWT_SECRET` to a long random secret. Ensure `DATABASE_URL` matches your local database.
3. Create tables:
   ```bash
   docker compose exec -T db psql -U janefrey_app -d janefrey < server/db/schema.sql
   ```
4. Install dependencies:
   ```bash
   npm install
   npm --prefix client install
   npm --prefix server install
   ```
5. Start both apps:
   ```bash
   npm run dev
   ```
   Frontend: http://localhost:5173  
   API health: http://localhost:4000/api/health

## API overview
- `POST /api/auth/register` — customer or seller registration
- `POST /api/auth/login` — login
- `GET /api/products` — browse products; optional `?search=` and `?category=`
- `POST /api/products` — approved seller adds a product (Bearer token)
- `PATCH /api/products/:id` — seller owner or admin edits a product
- `POST /api/orders` — customer creates an order (Bearer token)
- `GET /api/orders/mine` — own orders with line items; admin can view recent orders
- `PATCH /api/orders/:id/status` — admin updates an order status (`pending`, `confirmed`, `preparing`, `shipped`, `delivered`, `cancelled`)
- `GET /api/admin/sellers` — admin lists sellers
- `PATCH /api/admin/sellers/:id/status` — admin approves/rejects seller
- `GET /api/admin/summary` — admin summary

## Important security and launch notes
This is a development foundation, not a production-ready live marketplace. Before public launch:
- Create the first admin account through a controlled seed script or secure manual process; public registration deliberately does not allow the `admin` role.
- Add automated tests, email/phone verification, password reset, audit logs, backups, monitoring, and stricter production CORS/rate limits.
- Integrate a supported payment provider only after merchant onboarding and testing. The current API does not charge customers or transfer seller payouts.
- Implement seller payout ledger and refunds/returns before collecting real money.
- Confirm the commission rate and legal/tax obligations. `COMMISSION_PERCENT=10` is a configurable demo default, not a final commercial agreement.
- Add safe image upload/storage with file type and size validation; current product API accepts an image URL only.
- Add seller-specific fulfillment statuses if multiple sellers may fulfill one customer order; the current status is order-wide and controlled by Admin.
- Use HTTPS and secret management in production. Never commit `.env`.

The frontend is wired to the current API for the implemented flows, but still needs full browser, security, and end-to-end testing before launch.


## Frontend/API integration (current increment)
The React app now calls the API for product listing, registration, login, seller product creation, admin seller approval, and customer order creation. It stores the short-lived JWT in browser local storage for this development prototype. Demo catalogue entries remain visible if the API is unavailable; demo products cannot be checked out.

For a different API host, create `client/.env` with:
```bash
VITE_API_URL=http://localhost:4000/api
```

## Create the first admin
1. Add `ADMIN_NAME`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` (14+ characters) to `server/.env`.
2. From the `server` folder run:
   ```bash
   npm run create-admin
   ```
3. Sign in on the website using that admin email/password.

Do not expose the admin creation script publicly or commit credentials.


## Order management increment
The admin dashboard shows user, active-product, order, and commission totals. Admins can review orders with their item lines and update the overall order status. Customers and sellers see orders associated with their accounts. This is a single overall order status; multi-seller orders may need per-seller fulfillment records in a later version.
