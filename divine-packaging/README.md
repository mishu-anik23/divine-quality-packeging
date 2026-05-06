# Divine Quality Packaging — Full-Stack Website

> Corrugated & eco-friendly packaging manufacturer · Jatrabari H-5, Dhaka, Bangladesh

---

## 🗂 Project Structure

```
divine-packaging/
├── frontend/                  # Next.js 14 app (React + Tailwind)
│   ├── pages/
│   │   ├── index.jsx          ← Home page
│   │   ├── products.jsx       ← Product catalog + filters
│   │   ├── quote.jsx          ← 7-step custom quote builder
│   │   ├── trade.jsx          ← Import/Export Hub
│   │   ├── thermal.jsx        ← Thermal printing showcase
│   │   ├── about.jsx          ← Company history & facility
│   │   └── contact.jsx        ← Contact form + WhatsApp
│   ├── components/
│   │   ├── Layout.jsx         ← Page wrapper (Navbar + Footer)
│   │   ├── Navbar.jsx         ← Sticky nav with currency switcher
│   │   ├── Footer.jsx         ← Full footer with links
│   │   ├── ProductCard.jsx    ← Reusable product card
│   │   └── QuoteBuilder.jsx   ← Full multi-step quote form (7 steps)
│   ├── lib/
│   │   ├── store.js           ← Zustand stores (currency, quote, trade)
│   │   ├── api.js             ← Axios API client
│   │   └── constants.js       ← Products, countries, shipping data
│   └── styles/globals.css     ← Tailwind + brand tokens
│
├── backend/                   # Node.js + Express REST API
│   ├── server.js              ← Express entry point
│   ├── routes/
│   │   ├── products.js        ← GET /api/products (filter, sort, search)
│   │   ├── quote.js           ← POST /api/quote + POST /api/quote/request
│   │   ├── shipping.js        ← GET /api/shipping-rates
│   │   ├── exchangeRates.js   ← GET /api/exchange-rates (cached)
│   │   ├── contact.js         ← POST /api/contact
│   │   ├── upload.js          ← POST /api/upload/artwork
│   │   └── auth.js            ← Register / Login / My Quotes
│   ├── models/
│   │   └── mailer.js          ← Nodemailer email templates
│   ├── middleware/
│   │   └── auth.js            ← JWT auth middleware
│   └── db/
│       ├── index.js           ← PostgreSQL connection pool
│       ├── migrate.js         ← Database schema migrations
│       └── seed.js            ← Product seed data
│
├── docker-compose.yml         ← PostgreSQL + Redis + backend + frontend
└── README.md                  ← This file
```

---

## ⚡ Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- PostgreSQL 15+ (or Docker)
- Redis (or Docker)

### 1 · Clone and install

```bash
git clone https://github.com/your-org/divine-quality-packaging
cd divine-quality-packaging

# Install frontend deps
cd frontend && npm install

# Install backend deps
cd ../backend && npm install
```

### 2 · Configure environment

```bash
cd backend
cp .env.example .env
# Edit .env — set DB credentials, SMTP, JWT_SECRET
```

### 3 · Database setup

```bash
# Option A — Docker (recommended)
docker-compose up db redis -d

# Option B — local Postgres
createdb divine_packaging

# Run migrations and seed
cd backend
node db/migrate.js
node db/seed.js
```

### 4 · Start both servers

```bash
# Terminal 1 — Backend (port 4000)
cd backend
npm run dev

# Terminal 2 — Frontend (port 3000)
cd frontend
npm run dev
```

Open **http://localhost:3000**

---

## 🐳 Docker (Full Stack)

```bash
docker-compose up --build
```

Services started:
| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000      |
| Backend  | http://localhost:4000      |
| Postgres | localhost:5432             |
| Redis    | localhost:6379             |

---

## 🌐 API Reference

| Method | Endpoint                         | Description                             |
|--------|----------------------------------|-----------------------------------------|
| GET    | `/api/products`                  | List products (filter, sort, search)    |
| GET    | `/api/products/:slug`            | Single product detail                   |
| POST   | `/api/quote`                     | Instant price estimate                  |
| POST   | `/api/quote/request`             | Submit formal quote request             |
| GET    | `/api/quote/status/:ref`         | Check quote status by reference         |
| GET    | `/api/shipping-rates`            | Freight estimate from Dhaka             |
| GET    | `/api/shipping-rates/countries`  | All country rate table                  |
| GET    | `/api/exchange-rates`            | Live/cached exchange rates (USD base)   |
| POST   | `/api/contact`                   | Submit contact message                  |
| POST   | `/api/upload/artwork`            | Upload artwork file (multipart)         |
| POST   | `/api/auth/register`             | Customer registration                   |
| POST   | `/api/auth/login`                | Login → JWT token                       |
| GET    | `/api/auth/me`                   | Current user profile (auth required)    |
| GET    | `/api/auth/my-quotes`            | Customer's quote history (auth)         |
| GET    | `/health`                        | Health check                            |

### Example: Get Estimate

```bash
POST /api/quote
{
  "productId": 1,
  "quantity": 1000,
  "printing": "thermal",
  "extras": ["lam", "hdl"],
  "dimensions": { "l": 40, "w": 30, "h": 25 }
}
```

Response:
```json
{
  "estimate": {
    "unitPrice": 2.5800,
    "minTotal": 2373.60,
    "maxTotal": 2786.40,
    "leadTime": "7–10",
    "discountPct": 8,
    "printExtra": 0.50,
    "extrasTotal": 0.25
  },
  "product": { "id": 1, "name": "Standard Corrugated Box" }
}
```

---

## 🎨 Design System

| Token         | Value                |
|---------------|----------------------|
| Forest Green  | `#2C5F2D`            |
| Light Green   | `#97BC62`            |
| Paper White   | `#F5F2E6`            |
| Thermal Orange| `#D96C1E`            |
| Fonts         | Poppins + Georgia    |

---

## 🚀 Deployment

### Frontend → Vercel

```bash
cd frontend
npx vercel --prod
# Set NEXT_PUBLIC_API_URL=https://api.divinequalitypackaging.com
```

### Backend → DigitalOcean / AWS

1. Provision Ubuntu 22.04 droplet
2. Install Node 20, PostgreSQL 16, Redis 7
3. Clone repo, configure `.env`
4. Run migrations: `node db/migrate.js && node db/seed.js`
5. Use PM2: `pm2 start server.js --name dqp-api`
6. Nginx reverse proxy on port 80/443 → 4000
7. SSL via Certbot

---

## 📦 Key Features

- ✅ **12 Product types** with live currency conversion (USD/BDT/EUR/GBP)
- ✅ **7-step quote builder** — product → dims → qty → print → extras → estimate → contact
- ✅ **Import/Export Hub** — freight estimator, exchange rates, HS codes, Incoterms guide
- ✅ **Thermal printing showcase** — substrate compatibility matrix, artwork upload
- ✅ **Export documentation support** — proforma invoice, packing list, C/O
- ✅ **Email notifications** — quote confirmation to customer + alert to sales team
- ✅ **JWT authentication** — customer accounts with quote history
- ✅ **PostgreSQL** — full schema with indexes and triggers
- ✅ **Rate limiting, CORS, Helmet** — production security defaults
- ✅ **Docker Compose** — one-command local dev environment
- ✅ **i18n ready** — English + Bengali locale support

---

## 📧 Contact

**Divine Quality Packaging**  
Jatrabari H-5, Dhaka 1204, Bangladesh  
sales@divinequalitypackaging.com  
+880-1700-000000
