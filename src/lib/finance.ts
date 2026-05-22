import { APP_LOCALE, APP_TIME_ZONE, DEFAULT_CURRENCY } from "@/lib/constants";
import {
  getDateLocale,
  getDictionary,
  translateCategory,
  type Locale,
} from "@/lib/i18n";
import type { Budget, FinancialInsight, Transaction } from "@/lib/types";

export type DashboardAnalytics = {
  balance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  netSavings: number;
  topSpendingCategory: string;
  incomeExpense: { name: string; income: number; expense: number }[];
  expenseByCategory: { name: string; value: number }[];
  dailyCashflow: { date: string; income: number; expense: number; net: number }[];
  budgetUsage: {
    id: string;
    category: string;
    limit: number;
    spent: number;
    remaining: number;
    percent: number;
  }[];
};

function normalizeRupiahPrefix(value: string) {
  return value.replace(/^Rp[\s\u00A0]+/, "Rp");
}

export function formatCurrency(value: number, currency = DEFAULT_CURRENCY) {
  const formatted = new Intl.NumberFormat(APP_LOCALE, {
    style: "currency",
    currency: currency === DEFAULT_CURRENCY ? currency : DEFAULT_CURRENCY,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

  return normalizeRupiahPrefix(formatted);
}

export function formatCompactCurrency(value: number, currency = DEFAULT_CURRENCY) {
  const formatted = new Intl.NumberFormat(APP_LOCALE, {
    style: "currency",
    currency: currency === DEFAULT_CURRENCY ? currency : DEFAULT_CURRENCY,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(Number.isFinite(value) ? value : 0);

  return normalizeRupiahPrefix(formatted);
}

export function formatDate(value: string, locale: Locale = "en") {
  return new Intl.DateTimeFormat(getDateLocale(locale), {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: APP_TIME_ZONE,
  }).format(new Date(`${value}T00:00:00+07:00`));
}

export function todayInJakarta(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: APP_TIME_ZONE,
  }).formatToParts(date);

  const value = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${value.year}-${value.month}-${value.day}`;
}

export function currentMonthValue(date = new Date()) {
  return todayInJakarta(date).slice(0, 7);
}

export function monthToDate(month: string) {
  return `${month.slice(0, 7)}-01`;
}

export function getMonthRange(month = currentMonthValue(), locale: Locale = "en") {
  const [year, monthNumber] = month.slice(0, 7).split("-").map(Number);
  const start = `${year}-${String(monthNumber).padStart(2, "0")}-01`;
  const nextYear = monthNumber === 12 ? year + 1 : year;
  const nextMonth = monthNumber === 12 ? 1 : monthNumber + 1;
  const end = `${nextYear}-${String(nextMonth).padStart(2, "0")}-01`;
  const label = new Intl.DateTimeFormat(getDateLocale(locale), {
    month: "long",
    year: "numeric",
    timeZone: APP_TIME_ZONE,
  }).format(new Date(`${start}T00:00:00+07:00`));

  return { start, end, label, month: start.slice(0, 7) };
}

export function normalizeTransaction(row: Record<string, unknown>): Transaction {
  return {
    id: String(row.id),
    user_id: String(row.user_id),
    type: row.type === "income" ? "income" : "expense",
    amount: Number(row.amount ?? 0),
    category: String(row.category ?? "Other"),
    note: row.note ? String(row.note) : null,
    transaction_date: String(row.transaction_date),
    payment_method: row.payment_method ? String(row.payment_method) : null,
    created_at: String(row.created_at),
  };
}

export function normalizeBudget(row: Record<string, unknown>): Budget {
  return {
    id: String(row.id),
    user_id: String(row.user_id),
    category: String(row.category ?? "Other"),
    month: String(row.month),
    monthly_limit: Number(row.monthly_limit ?? 0),
    created_at: String(row.created_at),
  };
}

export function buildAnalytics(
  transactions: Transaction[],
  budgets: Budget[] = [],
): DashboardAnalytics {
  let monthlyIncome = 0;
  let monthlyExpense = 0;
  const categoryTotals = new Map<string, number>();
  const dayTotals = new Map<
    string,
    { date: string; income: number; expense: number; net: number }
  >();

  for (const transaction of transactions) {
    const day = transaction.transaction_date;
    const existingDay = dayTotals.get(day) ?? {
      date: day.slice(5),
      income: 0,
      expense: 0,
      net: 0,
    };

    if (transaction.type === "income") {
      monthlyIncome += transaction.amount;
      existingDay.income += transaction.amount;
      existingDay.net += transaction.amount;
    } else {
      monthlyExpense += transaction.amount;
      existingDay.expense += transaction.amount;
      existingDay.net -= transaction.amount;
      categoryTotals.set(
        transaction.category,
        (categoryTotals.get(transaction.category) ?? 0) + transaction.amount,
      );
    }

    dayTotals.set(day, existingDay);
  }

  const expenseByCategory = [...categoryTotals.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const budgetUsage = budgets.map((budget) => {
    const spent = categoryTotals.get(budget.category) ?? 0;
    const percent =
      budget.monthly_limit > 0 ? Math.min((spent / budget.monthly_limit) * 100, 999) : 0;

    return {
      id: budget.id,
      category: budget.category,
      limit: budget.monthly_limit,
      spent,
      remaining: budget.monthly_limit - spent,
      percent,
    };
  });

  return {
    balance: monthlyIncome - monthlyExpense,
    monthlyIncome,
    monthlyExpense,
    netSavings: monthlyIncome - monthlyExpense,
    topSpendingCategory: expenseByCategory[0]?.name ?? "No spending yet",
    incomeExpense: [
      { name: "Income", income: monthlyIncome, expense: 0 },
      { name: "Expense", income: 0, expense: monthlyExpense },
    ],
    expenseByCategory,
    dailyCashflow: [...dayTotals.entries()]
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .map(([, value]) => value),
    budgetUsage,
  };
}

export function fallbackInsight(
  transactions: Transaction[],
  budgets: Budget[],
  currency = DEFAULT_CURRENCY,
  locale: Locale = "en",
): FinancialInsight {
  const t = getDictionary(locale);
  const analytics = buildAnalytics(transactions, budgets);
  const overspending = analytics.budgetUsage
    .filter((budget) => budget.percent >= 100)
    .map(
      (budget) =>
        locale === "id"
          ? `${translateCategory(t, budget.category)} melebihi anggaran sebesar ${formatCurrency(
              Math.abs(budget.remaining),
              currency,
            )}.`
          : `${budget.category} is over budget by ${formatCurrency(
              Math.abs(budget.remaining),
              currency,
            )}.`,
    );

  return {
    summary:
      transactions.length === 0
        ? locale === "id"
          ? "Riwayat transaksi belum cukup. Tambahkan pemasukan dan pengeluaran untuk membuka insight yang lebih kuat."
          : "There is not enough transaction history yet. Add income and expenses to unlock stronger insights."
        : locale === "id"
          ? `Kamu memperoleh ${formatCurrency(
              analytics.monthlyIncome,
              currency,
            )} dan membelanjakan ${formatCurrency(
              analytics.monthlyExpense,
              currency,
            )}, sehingga tabungan bersih tersisa ${formatCurrency(
              analytics.netSavings,
              currency,
            )}.`
          : `You earned ${formatCurrency(
              analytics.monthlyIncome,
              currency,
            )} and spent ${formatCurrency(
              analytics.monthlyExpense,
              currency,
            )}, leaving ${formatCurrency(analytics.netSavings, currency)} in net savings.`,
    biggestExpenseCategory: translateCategory(t, analytics.topSpendingCategory),
    overspendingWarnings: overspending,
    savingTips:
      locale === "id"
        ? [
            "Jadwalkan tinjauan pengeluaran mingguan agar kebocoran kecil tertangkap sebelum akhir bulan.",
            "Sisihkan jumlah tetap ke tabungan segera setelah pemasukan masuk.",
            "Sediakan satu kategori fleksibel untuk kejutan agar anggaran inti tetap aman.",
          ]
        : [
            "Set a weekly spending review so small leaks are caught before month end.",
            "Route a fixed amount to savings right after income lands.",
            "Keep one flexible category for surprises instead of breaking core budgets.",
          ],
    predictedEndOfMonthBalance: analytics.balance,
    confidence: transactions.length > 10 ? "medium" : "low",
  };
}
