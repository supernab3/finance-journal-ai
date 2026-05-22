import {
  BarChart3,
  Bot,
  Home,
  ListChecks,
  PieChart,
  ReceiptText,
  Settings,
  Target,
} from "lucide-react";

export const APP_NAME = "Finance Journal AI";

export const APP_LOCALE = "id-ID";
export const APP_TIME_ZONE = "Asia/Jakarta";
export const DEFAULT_CURRENCY = "IDR";

export const transactionCategories = [
  "Salary",
  "Freelance",
  "Investment",
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Shopping",
  "Health",
  "Education",
  "Entertainment",
  "Travel",
  "Subscriptions",
  "Savings",
  "Other",
] as const;

export const expenseCategories = transactionCategories.filter(
  (category) => !["Salary", "Freelance", "Investment"].includes(category),
);

export const paymentMethods = [
  "Cash",
  "Debit card",
  "Credit card",
  "Bank transfer",
  "E-wallet",
  "Other",
] as const;

export const appNavItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/transactions", label: "Transactions", icon: ReceiptText },
  { href: "/budgets", label: "Budgets", icon: Target },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/ai", label: "AI", icon: Bot },
  { href: "/settings", label: "Settings", icon: Settings },
];

export const mobileNavItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/transactions", label: "Journal", icon: ListChecks },
  { href: "/budgets", label: "Budgets", icon: Target },
  { href: "/reports", label: "Reports", icon: PieChart },
  { href: "/ai", label: "AI", icon: Bot },
];
