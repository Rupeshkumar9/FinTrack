const GUEST_STORAGE_KEY = "fintrack-guest-data-v1";

export const GUEST_USER = {
  id: "guest-demo-user",
  name: "Guest Explorer",
  email: "guest@fintrack.demo",
  currency: "INR",
  avatar: null,
  isGuest: true,
};

function makeDateISO(monthsAgo, dayOfMonth) {
  const now = new Date();
  const year = now.getFullYear();
  const monthIndex = now.getMonth() - monthsAgo;
  const firstOfTarget = new Date(year, monthIndex, 1);
  const targetYear = firstOfTarget.getFullYear();
  const targetMonth = firstOfTarget.getMonth();
  const maxDay = new Date(targetYear, targetMonth + 1, 0).getDate();
  const safeDay = Math.min(Math.max(1, dayOfMonth), maxDay);
  const cappedDay =
    monthsAgo === 0 ? Math.min(safeDay, now.getDate()) : safeDay;
  const d = new Date(targetYear, targetMonth, cappedDay, 12, 0, 0);
  return d.toISOString();
}

function getMonthYear(monthsAgo = 0) {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, 1);
  return { month: d.getMonth() + 1, year: d.getFullYear() };
}

function buildSeedData() {
  const categories = [
    // Expense categories (8)
    {
      id: "guest-cat-housing",
      name: "Housing",
      icon: "🏠",
      color: "#4e8cff",
      type: "expense",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-food",
      name: "Food & Dining",
      icon: "🛒",
      color: "#f97316",
      type: "expense",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-transport",
      name: "Transport",
      icon: "🚗",
      color: "#f59e0b",
      type: "expense",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-utilities",
      name: "Utilities",
      icon: "💡",
      color: "#64748b",
      type: "expense",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-shopping",
      name: "Shopping",
      icon: "🛍️",
      color: "#ec4899",
      type: "expense",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-entertainment",
      name: "Entertainment",
      icon: "🎬",
      color: "#8b5cf6",
      type: "expense",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-health",
      name: "Health & Fitness",
      icon: "🏥",
      color: "#06b6d4",
      type: "expense",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-subscriptions",
      name: "Subscriptions",
      icon: "📱",
      color: "#6366f1",
      type: "expense",
      userId: GUEST_USER.id,
    },
    // Income categories (4)
    {
      id: "guest-cat-salary",
      name: "Salary",
      icon: "💼",
      color: "#10b981",
      type: "income",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-freelance",
      name: "Freelance",
      icon: "💻",
      color: "#059669",
      type: "income",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-investments",
      name: "Investments",
      icon: "📈",
      color: "#14b8a6",
      type: "income",
      userId: GUEST_USER.id,
    },
    {
      id: "guest-cat-rewards",
      name: "Rewards",
      icon: "🎁",
      color: "#22c55e",
      type: "income",
      userId: GUEST_USER.id,
    },
  ];

  const txSeeds = [
    // Current month (16 entries -> showcases pagination on Transactions page)
    {
      id: "g-tx-01",
      type: "income",
      amount: 68450,
      description: "Monthly product design salary",
      categoryId: "guest-cat-salary",
      mAgo: 0,
      day: 1,
    },
    {
      id: "g-tx-02",
      type: "income",
      amount: 18500,
      description: "Landing page audit retainer",
      categoryId: "guest-cat-freelance",
      mAgo: 0,
      day: 9,
    },
    {
      id: "g-tx-03",
      type: "income",
      amount: 3420,
      description: "Index fund dividend payout",
      categoryId: "guest-cat-investments",
      mAgo: 0,
      day: 14,
    },
    {
      id: "g-tx-04",
      type: "income",
      amount: 1180,
      description: "Credit card cashback statement",
      categoryId: "guest-cat-rewards",
      mAgo: 0,
      day: 19,
    },
    {
      id: "g-tx-05",
      type: "expense",
      amount: 19500,
      description: "Apartment rent and maintenance",
      categoryId: "guest-cat-housing",
      mAgo: 0,
      day: 2,
    },
    {
      id: "g-tx-06",
      type: "expense",
      amount: 4680,
      description: "Fresh market weekly groceries",
      categoryId: "guest-cat-food",
      mAgo: 0,
      day: 4,
    },
    {
      id: "g-tx-07",
      type: "expense",
      amount: 2890,
      description: "Electricity and water bill",
      categoryId: "guest-cat-utilities",
      mAgo: 0,
      day: 6,
    },
    {
      id: "g-tx-08",
      type: "expense",
      amount: 1299,
      description: "Fiber broadband monthly plan",
      categoryId: "guest-cat-utilities",
      mAgo: 0,
      day: 7,
    },
    {
      id: "g-tx-09",
      type: "expense",
      amount: 2150,
      description: "Fuel refill and metro pass",
      categoryId: "guest-cat-transport",
      mAgo: 0,
      day: 8,
    },
    {
      id: "g-tx-10",
      type: "expense",
      amount: 6490,
      description: "Mechanical keyboard and hub",
      categoryId: "guest-cat-shopping",
      mAgo: 0,
      day: 10,
    },
    {
      id: "g-tx-11",
      type: "expense",
      amount: 2340,
      description: "Dinner with college friends",
      categoryId: "guest-cat-food",
      mAgo: 0,
      day: 12,
    },
    {
      id: "g-tx-12",
      type: "expense",
      amount: 1600,
      description: "Gym membership renewal",
      categoryId: "guest-cat-health",
      mAgo: 0,
      day: 13,
    },
    {
      id: "g-tx-13",
      type: "expense",
      amount: 899,
      description: "Cloud storage and music bundle",
      categoryId: "guest-cat-subscriptions",
      mAgo: 0,
      day: 15,
    },
    {
      id: "g-tx-14",
      type: "expense",
      amount: 4920,
      description: "Winter jacket and running socks",
      categoryId: "guest-cat-shopping",
      mAgo: 0,
      day: 17,
    },
    {
      id: "g-tx-15",
      type: "expense",
      amount: 1875,
      description: "Specialty coffee and lunches",
      categoryId: "guest-cat-food",
      mAgo: 0,
      day: 21,
    },
    {
      id: "g-tx-16",
      type: "expense",
      amount: 1450,
      description: "Weekend cinema tickets",
      categoryId: "guest-cat-entertainment",
      mAgo: 0,
      day: 23,
    },

    // 1 month ago (realistic higher-expense month)
    {
      id: "g-tx-17",
      type: "income",
      amount: 68450,
      description: "Monthly product design salary",
      categoryId: "guest-cat-salary",
      mAgo: 1,
      day: 1,
    },
    {
      id: "g-tx-18",
      type: "income",
      amount: 12800,
      description: "Mobile app UI review",
      categoryId: "guest-cat-freelance",
      mAgo: 1,
      day: 16,
    },
    {
      id: "g-tx-19",
      type: "expense",
      amount: 19500,
      description: "Apartment rent and maintenance",
      categoryId: "guest-cat-housing",
      mAgo: 1,
      day: 2,
    },
    {
      id: "g-tx-20",
      type: "expense",
      amount: 27400,
      description: "Ergonomic monitor upgrade",
      categoryId: "guest-cat-shopping",
      mAgo: 1,
      day: 11,
    },
    {
      id: "g-tx-21",
      type: "expense",
      amount: 9640,
      description: "Groceries and dining out",
      categoryId: "guest-cat-food",
      mAgo: 1,
      day: 18,
    },
    {
      id: "g-tx-22",
      type: "expense",
      amount: 4320,
      description: "Power, water and internet",
      categoryId: "guest-cat-utilities",
      mAgo: 1,
      day: 9,
    },
    {
      id: "g-tx-23",
      type: "expense",
      amount: 6850,
      description: "Cab rides and intercity train",
      categoryId: "guest-cat-transport",
      mAgo: 1,
      day: 22,
    },

    // 2 months ago
    {
      id: "g-tx-24",
      type: "income",
      amount: 68450,
      description: "Monthly product design salary",
      categoryId: "guest-cat-salary",
      mAgo: 2,
      day: 1,
    },
    {
      id: "g-tx-25",
      type: "income",
      amount: 21500,
      description: "Design system workshop",
      categoryId: "guest-cat-freelance",
      mAgo: 2,
      day: 19,
    },
    {
      id: "g-tx-26",
      type: "expense",
      amount: 19500,
      description: "Apartment rent and maintenance",
      categoryId: "guest-cat-housing",
      mAgo: 2,
      day: 2,
    },
    {
      id: "g-tx-27",
      type: "expense",
      amount: 8420,
      description: "Monthly grocery runs",
      categoryId: "guest-cat-food",
      mAgo: 2,
      day: 14,
    },
    {
      id: "g-tx-28",
      type: "expense",
      amount: 4110,
      description: "Utility bills and fiber",
      categoryId: "guest-cat-utilities",
      mAgo: 2,
      day: 8,
    },
    {
      id: "g-tx-29",
      type: "expense",
      amount: 5280,
      description: "Festival gifts and apparel",
      categoryId: "guest-cat-shopping",
      mAgo: 2,
      day: 25,
    },

    // 3 months ago
    {
      id: "g-tx-30",
      type: "income",
      amount: 64200,
      description: "Monthly product design salary",
      categoryId: "guest-cat-salary",
      mAgo: 3,
      day: 1,
    },
    {
      id: "g-tx-31",
      type: "income",
      amount: 9600,
      description: "Dashboard prototype sprint",
      categoryId: "guest-cat-freelance",
      mAgo: 3,
      day: 12,
    },
    {
      id: "g-tx-32",
      type: "expense",
      amount: 19500,
      description: "Apartment rent and maintenance",
      categoryId: "guest-cat-housing",
      mAgo: 3,
      day: 2,
    },
    {
      id: "g-tx-33",
      type: "expense",
      amount: 7950,
      description: "Food delivery and market",
      categoryId: "guest-cat-food",
      mAgo: 3,
      day: 17,
    },
    {
      id: "g-tx-34",
      type: "expense",
      amount: 3890,
      description: "Power and mobile bills",
      categoryId: "guest-cat-utilities",
      mAgo: 3,
      day: 7,
    },
    {
      id: "g-tx-35",
      type: "expense",
      amount: 3640,
      description: "Fuel and parking passes",
      categoryId: "guest-cat-transport",
      mAgo: 3,
      day: 20,
    },

    // 4 months ago
    {
      id: "g-tx-36",
      type: "income",
      amount: 64200,
      description: "Monthly product design salary",
      categoryId: "guest-cat-salary",
      mAgo: 4,
      day: 1,
    },
    {
      id: "g-tx-37",
      type: "income",
      amount: 2740,
      description: "Quarterly bond interest",
      categoryId: "guest-cat-investments",
      mAgo: 4,
      day: 22,
    },
    {
      id: "g-tx-38",
      type: "expense",
      amount: 19500,
      description: "Apartment rent and maintenance",
      categoryId: "guest-cat-housing",
      mAgo: 4,
      day: 2,
    },
    {
      id: "g-tx-39",
      type: "expense",
      amount: 8120,
      description: "Groceries and weekend meals",
      categoryId: "guest-cat-food",
      mAgo: 4,
      day: 15,
    },
    {
      id: "g-tx-40",
      type: "expense",
      amount: 4460,
      description: "Electricity and gas cylinder",
      categoryId: "guest-cat-utilities",
      mAgo: 4,
      day: 10,
    },
    {
      id: "g-tx-41",
      type: "expense",
      amount: 6190,
      description: "Annual dental checkup",
      categoryId: "guest-cat-health",
      mAgo: 4,
      day: 19,
    },

    // 5 months ago
    {
      id: "g-tx-42",
      type: "income",
      amount: 64200,
      description: "Monthly product design salary",
      categoryId: "guest-cat-salary",
      mAgo: 5,
      day: 1,
    },
    {
      id: "g-tx-43",
      type: "income",
      amount: 15400,
      description: "Brand identity side project",
      categoryId: "guest-cat-freelance",
      mAgo: 5,
      day: 18,
    },
    {
      id: "g-tx-44",
      type: "expense",
      amount: 19500,
      description: "Apartment rent and maintenance",
      categoryId: "guest-cat-housing",
      mAgo: 5,
      day: 2,
    },
    {
      id: "g-tx-45",
      type: "expense",
      amount: 7480,
      description: "Supermarket and coffee beans",
      categoryId: "guest-cat-food",
      mAgo: 5,
      day: 11,
    },
    {
      id: "g-tx-46",
      type: "expense",
      amount: 3920,
      description: "Utilities and broadband",
      categoryId: "guest-cat-utilities",
      mAgo: 5,
      day: 8,
    },
    {
      id: "g-tx-47",
      type: "expense",
      amount: 4250,
      description: "Concert tickets and streaming",
      categoryId: "guest-cat-entertainment",
      mAgo: 5,
      day: 24,
    },
  ];

  const transactions = txSeeds.map((seed) => {
    const dateISO = makeDateISO(seed.mAgo, seed.day);
    return {
      id: seed.id,
      amount: seed.amount,
      type: seed.type,
      description: seed.description,
      date: dateISO,
      categoryId: seed.categoryId,
      userId: GUEST_USER.id,
      createdAt: dateISO,
    };
  });

  const curr = getMonthYear(0);
  const prev = getMonthYear(1);

  // Budgets show safe (<80%), warning (80-99%), and over budget (>=100%) states
  // Entertainment & Subscriptions intentionally omitted so "Set Budget" works right away
  const budgets = [
    {
      id: "g-bud-01",
      categoryId: "guest-cat-housing",
      amount: 24000,
      month: curr.month,
      year: curr.year,
      userId: GUEST_USER.id,
    },
    {
      id: "g-bud-02",
      categoryId: "guest-cat-food",
      amount: 10000,
      month: curr.month,
      year: curr.year,
      userId: GUEST_USER.id,
    },
    {
      id: "g-bud-03",
      categoryId: "guest-cat-utilities",
      amount: 5000,
      month: curr.month,
      year: curr.year,
      userId: GUEST_USER.id,
    },
    {
      id: "g-bud-04",
      categoryId: "guest-cat-shopping",
      amount: 10000,
      month: curr.month,
      year: curr.year,
      userId: GUEST_USER.id,
    },
    {
      id: "g-bud-05",
      categoryId: "guest-cat-transport",
      amount: 3800,
      month: curr.month,
      year: curr.year,
      userId: GUEST_USER.id,
    },
    {
      id: "g-bud-06",
      categoryId: "guest-cat-health",
      amount: 3000,
      month: curr.month,
      year: curr.year,
      userId: GUEST_USER.id,
    },

    // Previous month snapshot
    {
      id: "g-bud-07",
      categoryId: "guest-cat-housing",
      amount: 24000,
      month: prev.month,
      year: prev.year,
      userId: GUEST_USER.id,
    },
    {
      id: "g-bud-08",
      categoryId: "guest-cat-food",
      amount: 11000,
      month: prev.month,
      year: prev.year,
      userId: GUEST_USER.id,
    },
    {
      id: "g-bud-09",
      categoryId: "guest-cat-shopping",
      amount: 15000,
      month: prev.month,
      year: prev.year,
      userId: GUEST_USER.id,
    },
  ];

  return {
    profile: {
      name: GUEST_USER.name,
      email: GUEST_USER.email,
      currency: GUEST_USER.currency,
    },
    categories,
    transactions,
    budgets,
  };
}

function loadStore() {
  if (typeof window === "undefined") {
    return buildSeedData();
  }
  try {
    const raw = window.localStorage.getItem(GUEST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        Array.isArray(parsed.categories) &&
        Array.isArray(parsed.transactions) &&
        Array.isArray(parsed.budgets)
      ) {
        return parsed;
      }
    }
  } catch {
    // Fall back to fresh seed data if storage is unavailable or corrupted
  }
  const fresh = buildSeedData();
  saveStore(fresh);
  return fresh;
}

function saveStore(store) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

const ALLOWED_CURRENCIES = ["INR", "USD", "EUR", "GBP"];

export function getGuestUser() {
  const store = loadStore();
  return {
    ...GUEST_USER,
    name: store.profile?.name || GUEST_USER.name,
    email: store.profile?.email || GUEST_USER.email,
    currency: ALLOWED_CURRENCIES.includes(store.profile?.currency)
      ? store.profile.currency
      : GUEST_USER.currency,
  };
}

export async function updateGuestProfile(data = {}) {
  const rawName = typeof data.name === "string" ? data.name.trim() : "";
  const rawEmail =
    typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  const rawCurrency =
    typeof data.currency === "string" ? data.currency.toUpperCase() : undefined;

  if (rawName.length < 2) throw makeError("Name must be at least 2 characters");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(rawEmail))
    throw makeError("Please enter a valid email address");
  if (rawCurrency !== undefined && !ALLOWED_CURRENCIES.includes(rawCurrency)) {
    throw makeError("Unsupported currency selected");
  }

  const store = loadStore();
  const nextCurrency =
    rawCurrency || store.profile?.currency || GUEST_USER.currency;
  store.profile = { name: rawName, email: rawEmail, currency: nextCurrency };
  saveStore(store);

  return {
    ...GUEST_USER,
    name: rawName,
    email: rawEmail,
    currency: nextCurrency,
  };
}

export function resetGuestData() {
  const fresh = buildSeedData();
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(GUEST_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  saveStore(fresh);
  return fresh;
}

function attachCategory(item, categories) {
  const category = categories.find((c) => c.id === item.categoryId) || null;
  return { ...item, category };
}

function makeError(message) {
  const err = new Error(message);
  err.response = { data: { message } };
  return err;
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function inMonthRange(dateStr, month, year) {
  const d = new Date(dateStr);
  return d.getMonth() + 1 === month && d.getFullYear() === year;
}

export const guestTransactionService = {
  getAll: async (params = {}) => {
    const store = loadStore();
    const {
      type,
      categoryId,
      startDate,
      endDate,
      search,
      page = 1,
      limit = 20,
    } = params;

    let filtered = store.transactions.slice();

    if (type) {
      filtered = filtered.filter((t) => t.type === type);
    }
    if (categoryId) {
      filtered = filtered.filter((t) => t.categoryId === categoryId);
    }
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      filtered = filtered.filter((t) =>
        (t.description || "").toLowerCase().includes(q),
      );
    }
    if (startDate) {
      const start = new Date(startDate);
      filtered = filtered.filter((t) => new Date(t.date) >= start);
    }
    if (endDate) {
      const end = new Date(`${endDate}T23:59:59`);
      filtered = filtered.filter((t) => new Date(t.date) <= end);
    }

    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    const safePage = Math.max(1, parseInt(page, 10) || 1);
    const safeLimit = Math.max(1, parseInt(limit, 10) || 20);
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / safeLimit));
    const startIdx = (safePage - 1) * safeLimit;
    const transactions = filtered
      .slice(startIdx, startIdx + safeLimit)
      .map((t) => attachCategory(t, store.categories));

    return { transactions, total, page: safePage, totalPages };
  },

  create: async (data) => {
    const store = loadStore();
    const tx = {
      id: makeId("g-tx"),
      amount: parseFloat(data.amount),
      type: data.type,
      description: data.description,
      date: data.date
        ? new Date(data.date).toISOString()
        : new Date().toISOString(),
      categoryId: data.categoryId,
      userId: GUEST_USER.id,
      createdAt: new Date().toISOString(),
    };
    store.transactions.unshift(tx);
    saveStore(store);
    return attachCategory(tx, store.categories);
  },

  update: async (id, data) => {
    const store = loadStore();
    const idx = store.transactions.findIndex((t) => t.id === id);
    if (idx === -1) throw makeError("Transaction not found");

    const current = store.transactions[idx];
    const updated = {
      ...current,
      amount:
        data.amount !== undefined ? parseFloat(data.amount) : current.amount,
      type: data.type || current.type,
      description:
        data.description !== undefined ? data.description : current.description,
      date: data.date ? new Date(data.date).toISOString() : current.date,
      categoryId: data.categoryId || current.categoryId,
    };
    store.transactions[idx] = updated;
    saveStore(store);
    return attachCategory(updated, store.categories);
  },

  delete: async (id) => {
    const store = loadStore();
    store.transactions = store.transactions.filter((t) => t.id !== id);
    saveStore(store);
    return { message: "Transaction deleted" };
  },

  getSummary: async (params = {}) => {
    const store = loadStore();
    const now = new Date();
    const m = parseInt(params.month, 10) || now.getMonth() + 1;
    const y = parseInt(params.year, 10) || now.getFullYear();

    const monthlyTx = store.transactions
      .filter((t) => inMonthRange(t.date, m, y))
      .map((t) => attachCategory(t, store.categories));

    const income = monthlyTx
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = monthlyTx
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const categoryBreakdown = {};
    monthlyTx
      .filter((t) => t.type === "expense" && t.category)
      .forEach((t) => {
        const key = t.category.name;
        if (!categoryBreakdown[key]) {
          categoryBreakdown[key] = {
            amount: 0,
            color: t.category.color,
            icon: t.category.icon,
          };
        }
        categoryBreakdown[key].amount += t.amount;
      });

    return {
      income,
      expense,
      balance: income - expense,
      savingsRate:
        income > 0 ? (((income - expense) / income) * 100).toFixed(1) : 0,
      categoryBreakdown,
      transactionCount: monthlyTx.length,
    };
  },
};

export const guestCategoryService = {
  getAll: async () => {
    const store = loadStore();
    return store.categories
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name));
  },

  create: async (data) => {
    const store = loadStore();
    const trimmed = (data.name || "").trim();
    if (!trimmed) throw makeError("Category name is required");

    const exists = store.categories.some(
      (c) => c.name.toLowerCase() === trimmed.toLowerCase(),
    );
    if (exists) throw makeError("A category with this name already exists");

    const cat = {
      id: makeId("guest-cat"),
      name: trimmed,
      icon: data.icon || "📦",
      color: data.color || "#6366f1",
      type: data.type || "expense",
      userId: GUEST_USER.id,
    };
    store.categories.push(cat);
    saveStore(store);
    return cat;
  },

  update: async (id, data) => {
    const store = loadStore();
    const idx = store.categories.findIndex((c) => c.id === id);
    if (idx === -1) throw makeError("Category not found");
    const updated = { ...store.categories[idx], ...data };
    store.categories[idx] = updated;
    saveStore(store);
    return updated;
  },

  delete: async (id) => {
    const store = loadStore();
    const usedInTx = store.transactions.some((t) => t.categoryId === id);
    if (usedInTx) {
      throw makeError("Cannot delete category with existing transactions");
    }
    store.categories = store.categories.filter((c) => c.id !== id);
    store.budgets = store.budgets.filter((b) => b.categoryId !== id);
    saveStore(store);
    return { message: "Category deleted" };
  },
};

export const guestBudgetService = {
  getAll: async (params = {}) => {
    const store = loadStore();
    const now = new Date();
    const m = parseInt(params.month, 10) || now.getMonth() + 1;
    const y = parseInt(params.year, 10) || now.getFullYear();

    return store.budgets
      .filter((b) => b.month === m && b.year === y)
      .map((budget) => {
        const spent = store.transactions
          .filter(
            (t) =>
              t.categoryId === budget.categoryId &&
              t.type === "expense" &&
              inMonthRange(t.date, m, y),
          )
          .reduce((sum, t) => sum + t.amount, 0);

        return {
          ...budget,
          category:
            store.categories.find((c) => c.id === budget.categoryId) || null,
          spent,
          percentage:
            budget.amount > 0 ? Math.round((spent / budget.amount) * 100) : 0,
        };
      });
  },

  upsert: async (data) => {
    const store = loadStore();
    const now = new Date();
    const m = parseInt(data.month, 10) || now.getMonth() + 1;
    const y = parseInt(data.year, 10) || now.getFullYear();
    const amount = parseFloat(data.amount);

    const idx = store.budgets.findIndex(
      (b) => b.categoryId === data.categoryId && b.month === m && b.year === y,
    );

    if (idx !== -1) {
      store.budgets[idx] = { ...store.budgets[idx], amount };
      saveStore(store);
      return attachCategory(store.budgets[idx], store.categories);
    }

    const created = {
      id: makeId("g-bud"),
      amount,
      month: m,
      year: y,
      categoryId: data.categoryId,
      userId: GUEST_USER.id,
    };
    store.budgets.push(created);
    saveStore(store);
    return attachCategory(created, store.categories);
  },

  delete: async (id) => {
    const store = loadStore();
    store.budgets = store.budgets.filter((b) => b.id !== id);
    saveStore(store);
    return { message: "Budget deleted" };
  },
};

export const guestReportService = {
  monthly: async (params = {}) => {
    const store = loadStore();
    const months = parseInt(params.months, 10) || 6;
    const now = new Date();
    const result = [];

    for (let i = months - 1; i >= 0; i--) {
      const target = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const m = target.getMonth() + 1;
      const y = target.getFullYear();
      const monthlyTx = store.transactions.filter((t) =>
        inMonthRange(t.date, m, y),
      );
      const income = monthlyTx
        .filter((t) => t.type === "income")
        .reduce((s, t) => s + t.amount, 0);
      const expense = monthlyTx
        .filter((t) => t.type === "expense")
        .reduce((s, t) => s + t.amount, 0);

      result.push({
        month: target.toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
        income,
        expense,
        balance: income - expense,
      });
    }

    return result;
  },

  category: async (params = {}) => {
    const store = loadStore();
    const now = new Date();
    const m = parseInt(params.month, 10) || now.getMonth() + 1;
    const y = parseInt(params.year, 10) || now.getFullYear();

    const breakdown = {};
    store.transactions
      .filter((t) => t.type === "expense" && inMonthRange(t.date, m, y))
      .forEach((t) => {
        const cat = store.categories.find((c) => c.id === t.categoryId);
        if (!cat) return;
        if (!breakdown[t.categoryId]) {
          breakdown[t.categoryId] = {
            id: cat.id,
            name: cat.name,
            icon: cat.icon,
            color: cat.color,
            amount: 0,
          };
        }
        breakdown[t.categoryId].amount += t.amount;
      });

    return Object.values(breakdown).sort((a, b) => b.amount - a.amount);
  },

  exportCSV: async (params = {}) => {
    const store = loadStore();
    let list = store.transactions.slice();

    if (params.startDate) {
      const start = new Date(params.startDate);
      list = list.filter((t) => new Date(t.date) >= start);
    }
    if (params.endDate) {
      const end = new Date(`${params.endDate}T23:59:59`);
      list = list.filter((t) => new Date(t.date) <= end);
    }

    list.sort((a, b) => new Date(b.date) - new Date(a.date));

    const escapeCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = ["Date,Type,Category,Description,Amount"];
    list.forEach((t) => {
      const cat = store.categories.find((c) => c.id === t.categoryId);
      const dateStr = new Date(t.date).toISOString().split("T")[0];
      rows.push(
        [
          dateStr,
          t.type,
          escapeCell(cat?.name || "General"),
          escapeCell(t.description || ""),
          t.amount,
        ].join(","),
      );
    });

    return new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  },
};

export const guestServices = {
  transactionService: guestTransactionService,
  categoryService: guestCategoryService,
  budgetService: guestBudgetService,
  reportService: guestReportService,
};
