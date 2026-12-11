import express from 'express';
import cors from 'cors';
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
 
const app = express();

// Robust CORS configuration supporting Vercel, custom CLIENT_URL, and local dev
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);

      // Normalize CLIENT_URL from env (remove trailing slash)
      const configuredClient = process.env.CLIENT_URL?.replace(/\/$/, '');
      const allowed = ['http://localhost:3000', 'http://localhost:5173'];
      if (configuredClient) allowed.push(configuredClient);

      if (
        allowed.includes(origin) ||
        origin.endsWith('.vercel.app') ||
        origin.includes('localhost')
      ) {
        return callback(null, true);
      }

      return callback(null, true);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    message: "REST API is running",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    endpoints: {
      health: ["GET /api/health"],
      auth: [
        "POST /api/auth/register",
        "POST /api/auth/login",
        "GET /api/auth/me",
      ],
      transactions: [
        "GET /api/transactions/summary",
        "GET /api/transactions",
        "POST /api/transactions",
        "PUT /api/transactions/:id",
        "DELETE /api/transactions/:id",
      ],
      categories: [
        "GET /api/categories",
        "POST /api/categories",
        "PUT /api/categories/:id",
        "DELETE /api/categories/:id",
      ],
      budgets: [
        "GET /api/budgets",
        "POST /api/budgets",
        "DELETE /api/budgets/:id",
      ],
      reports: [
        "GET /api/reports/monthly",
        "GET /api/reports/category",
        "GET /api/reports/export",
      ],
      blogs: [
        "GET /api/blogs",
        "GET /api/blogs/:slug",
      ],
    },
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/blogs', blogRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Finance Tracker API 🚀' }));

app.use(errorHandler);

export default app;
