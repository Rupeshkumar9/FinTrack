# FinTrack — Clarity-First Personal Finance Tracker

Take complete control of your everyday money. FinTrack is a clean, fast personal finance workspace for logging income and expenses, setting monthly category budgets, inspecting 6-month cash flow trends, and exporting your ledger anytime — with zero ads or clutter.

---

## Highlights

- **Crisp Editorial Experience**: White, ink-black, orange, and emerald-green landing page built with static generation (SSG), plus an **Interactive Live Sandbox (Beta)** with a built-in currency converter visitors can test without signing up.
- **Light & Dark Dashboard Suite**: Defaults to a clean Light Mode matching the homepage with an instant sidebar toggle to Dark Mode, complete with shimmer skeleton loading states.
- **Smart Transaction Ledger**: Filter by type (`income` / `expense`), category, search keywords, or date range with server-side pagination.
- **Monthly Category Budgets**: Set category spending ceilings with visual progress alerts (`>80%` warning, `>=100%` exceeded).
- **6-Month Analytics & CSV Export**: Track income vs. expense trajectories, spending mix breakdowns, net surplus, and download your full ledger as `.csv` in one click.
- **Multi-Currency Ready**: Format accounts across `INR (₹)`, `USD ($)`, `EUR (€)`, and `GBP (£)`.
- **SSR FinTrack Journal (`/blog`)**: Server-rendered on every request from PostgreSQL with category filtering, search, dedicated article pages (`/blog/[slug]`), and `10 + 9` Load More pagination.
- **Private by Design**: Isolated user accounts with `bcryptjs` password hashing and `JWT` session authentication.

---

## Tech Stack

| Layer | Stack |
|---|---|
| **Frontend** | Next.js 16 (App Router), React 19, Tailwind CSS v4 |
| **UI & Charts** | Lucide Icons, Chart.js (`react-chartjs-2`), React Hot Toast |
| **HTTP Client** | Axios (client API requests) & native `fetch` (Next.js SSR) |
| **Backend** | Node.js (ES Modules), Express 4 |
| **Database** | PostgreSQL + Prisma ORM 5 |
| **Auth & Security** | `bcryptjs`, JSON Web Tokens (`jsonwebtoken`), CORS |
| **Dev Tooling** | ESLint 10, Nodemon, Concurrently |

---

## Repository Structure

```text
finTrack/
├── client/                              # Next.js 16 Frontend
│   ├── app/
│   │   ├── globals.css                  # Theme tokens, light/dark overrides & skeleton shimmer
│   │   ├── layout.jsx                   # Root layout with AuthProvider & Toaster
│   │   ├── page.jsx                     # SSG landing page
│   │   ├── login/page.jsx               # Sign In / Sign Up portal
│   │   ├── blog/
│   │   │   ├── page.jsx                 # SSR blog index (10 initial + Load More)
│   │   │   ├── loading.jsx              # Streaming SSR skeleton for /blog
│   │   │   └── [slug]/
│   │   │       ├── page.jsx             # SSR article reader
│   │   │       └── loading.jsx          # Streaming SSR skeleton for /blog/[slug]
│   │   └── dashboard/
│   │       ├── layout.jsx               # Sidebar shell, Light/Dark switcher & Home link
│   │       ├── page.jsx                 # Overview KPIs, Quick Add, charts & recent feed
│   │       ├── transactions/page.jsx    # Full ledger with search, filters & pagination
│   │       ├── budgets/page.jsx         # Monthly category budgets & limits
│   │       ├── reports/page.jsx         # 6-month trend charts & CSV export
│   │       └── settings/page.jsx        # Profile & custom emoji categories
│   ├── components/
│   │   ├── landing/
│   │   │   ├── LandingHeader.jsx        # Route-aware public navbar
│   │   │   ├── InteractiveSandbox.jsx   # In-browser Beta ledger & currency converter
│   │   │   └── FooterAuthLink.jsx       # Auth-aware Sign In / Dashboard footer link
│   │   ├── blog/
│   │   │   └── BlogLoadMoreGrid.jsx     # Client Load More grid (9 posts per batch)
│   │   └── dashboard/
│   │       └── DashboardSkeletons.jsx   # Shared shimmer skeletons for dashboard views
│   ├── context/
│   │   ├── AuthContext.jsx              # Auth state & token management
│   │   └── DashboardThemeContext.jsx    # Light/Dark dashboard preference
│   ├── services/
│   │   ├── api.js                       # Axios instance & auth interceptor
│   │   ├── authService.js               # Login, register & profile calls
│   │   └── dataService.js               # Transactions, categories, budgets & reports
│   ├── utils/
│   │   ├── blogApi.js                   # Server-side SSR blog fetch helpers
│   │   └── formatCurrency.js            # Multi-currency formatter
│   ├── eslint.config.js
│   ├── next.config.mjs                  # Rewrites /api/* -> Express backend
│   └── package.json
│
├── server/                              # Express REST API
│   ├── config/db.js                     # Prisma client & PostgreSQL connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── categoryController.js
│   │   ├── budgetController.js
│   │   ├── reportController.js
│   │   └── blogController.js
│   ├── middleware/
│   │   ├── auth.js                      # JWT auth guard
│   │   └── errorHandler.js
│   ├── prisma/
│   │   ├── schema.prisma                # User, Category, Transaction, Budget, BlogPost
│   │   ├── seedBlogs.js                 # Interactive add/delete CLI for sample blog posts
│   │   └── migrations/
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── budgetRoutes.js
│   │   ├── reportRoutes.js
│   │   └── blogRoutes.js
│   ├── app.js                           # Express app & route mounting
│   ├── server.js                        # Server bootstrap
│   └── package.json
│
├── package.json                         # Root workspace scripts (concurrently)
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** v18+ and **npm** v9+
- **PostgreSQL** database (local instance, Docker, or hosted Postgres such as Neon)

### 1. Install All Dependencies (Root)
From the repository root:
```bash
npm run install:all
```

### 2. Configure Environment Variables
**Backend (`server/.env`):**
```bash
cd server
cp .env.example .env
```
Set your PostgreSQL connection string and JWT secret:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/expense_tracker?schema=public"
JWT_SECRET=your_jwt_secret_key_here_min_32_chars
CLIENT_URL=http://localhost:3000
```

**Frontend (`client/.env.development` / `.env.local`):**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```
*(In local dev, `client/next.config.mjs` also proxies `/api/*` to `http://localhost:5000/api/*`.)*

### 3. Sync Database Schema & Seed Blog Posts
From `server/`:
```bash
npx prisma db push
npx prisma generate
node prisma/seedBlogs.js
```
*(Choose `1` to seed 25 sample FinTrack Journal articles, or `2` to delete posts.)*

### 4. Run Both Server & Client from Root
From the repository root:
```bash
npm run dev
```
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`

#### All Root Scripts
| Command | Description |
|---|---|
| `npm run install:all` | Install dependencies in root, `server/`, and `client/` |
| `npm run dev` | Run Express API and Next.js dev server concurrently |
| `npm run dev:server` | Run only the Express backend in dev mode |
| `npm run dev:client` | Run only the Next.js frontend in dev mode |
| `npm run build` | Generate Prisma client and build Next.js for production |
| `npm run start` | Start both backend and Next.js production servers concurrently |

---

## API Routes

Base URL: `http://localhost:5000` (protected routes require `Authorization: Bearer <token>`).

### Health & Info
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/` | Public | API status and endpoint index |
| `GET` | `/api/health` | Public | Health check |

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register user, seed default categories, return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/auth/me` | Protected | Fetch current authenticated user profile |

### Transactions (`/api/transactions`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/transactions` | Protected | List transactions (supports `page`, `limit`, `search`, `type`, `categoryId`, `startDate`, `endDate`) |
| `GET` | `/api/transactions/summary` | Protected | Get total balance, income, expenses, savings rate & category breakdown |
| `POST` | `/api/transactions` | Protected | Create a transaction |
| `PUT` | `/api/transactions/:id` | Protected | Update a transaction |
| `DELETE` | `/api/transactions/:id` | Protected | Delete a transaction |

### Categories (`/api/categories`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/categories` | Protected | List user categories |
| `POST` | `/api/categories` | Protected | Create custom category (name, icon, color, type) |
| `PUT` | `/api/categories/:id` | Protected | Update category |
| `DELETE` | `/api/categories/:id` | Protected | Delete unused category |

### Budgets (`/api/budgets`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/budgets` | Protected | Get monthly budgets with live spent % (`month`, `year`) |
| `POST` | `/api/budgets` | Protected | Create or update a monthly category budget limit |
| `DELETE` | `/api/budgets/:id` | Protected | Remove a budget limit |

### Reports (`/api/reports`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/reports/monthly` | Protected | Monthly income, expense & balance series (`months`) |
| `GET` | `/api/reports/category` | Protected | Category-wise spending aggregation |
| `GET` | `/api/reports/export` | Protected | Download filtered transactions as CSV |

### Blog (`/api/blogs`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/blogs` | Public | Paginated blog posts (`offset`, `limit`, `page`, `category`, `q`) + distinct `categories`, `total`, `hasMore` |
| `GET` | `/api/blogs/:slug` | Public | Fetch single post by `slug` + up to 3 related articles |

---

## License

Open-source under the ISC License.
