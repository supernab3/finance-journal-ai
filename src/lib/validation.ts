import { z } from "zod";
import { LOCALES } from "@/lib/i18n";
import { paymentMethods, transactionCategories } from "@/lib/constants";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const monthRegex = /^\d{4}-\d{2}$/;

function isRealDate(value: string) {
  if (!dateRegex.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isRealMonth(value: string) {
  if (!monthRegex.test(value)) {
    return false;
  }

  const [, month] = value.split("-").map(Number);
  return month >= 1 && month <= 12;
}

export const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z.coerce
    .number({ error: "Amount must be a number." })
    .positive("Amount must be greater than zero.")
    .max(1_000_000_000, "Amount is too large."),
  category: z.enum(transactionCategories, { error: "Choose a valid category." }),
  note: z
    .string()
    .trim()
    .max(240, "Note must be 240 characters or less.")
    .optional()
    .transform((value) => value || null),
  transaction_date: z.string().refine(isRealDate, "Use a valid transaction date."),
  payment_method: z
    .enum(paymentMethods, { error: "Choose a valid payment method." })
    .optional()
    .or(z.literal(""))
    .transform((value) => value || null),
});

export const budgetSchema = z.object({
  category: z
    .string()
    .trim()
    .min(1, "Choose a category.")
    .max(60, "Category is too long."),
  month: z.string().refine(isRealMonth, "Use a valid month."),
  monthly_limit: z.coerce
    .number({ error: "Budget must be a number." })
    .positive("Budget must be greater than zero.")
    .max(1_000_000_000, "Budget is too large."),
});

export const profileSchema = z.object({
  full_name: z.string().trim().max(120, "Name is too long.").optional(),
  currency: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{3}$/, "Currency must be a 3-letter ISO code.")
    .transform((value) => value.toUpperCase()),
  monthly_savings_goal: z.coerce
    .number({ error: "Savings goal must be a number." })
    .min(0, "Savings goal cannot be negative.")
    .max(1_000_000_000, "Savings goal is too large."),
});

export const aiRequestSchema = z.object({
  month: z.string().refine(isRealMonth, "Use a valid month."),
  language: z.enum(LOCALES).optional(),
});

export const emailReportSchema = z.object({
  month: z.string().refine(isRealMonth, "Use a valid month."),
  recipient_email: z.email("Use a valid email address."),
});

export const financialInsightSchema = z.object({
  summary: z.string().min(1),
  biggestExpenseCategory: z.string().min(1),
  overspendingWarnings: z.array(z.string()),
  savingTips: z.array(z.string()).min(1),
  predictedEndOfMonthBalance: z.number(),
  confidence: z.enum(["low", "medium", "high"]),
});

export type ActionState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export const initialActionState: ActionState = {
  ok: false,
  message: "",
};

export function formValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function categoryOptions() {
  return [...transactionCategories];
}
