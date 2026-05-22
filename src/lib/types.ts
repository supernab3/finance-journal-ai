export type TransactionType = "income" | "expense";

export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  currency: string;
  monthly_savings_goal: number;
  created_at: string;
  updated_at: string;
};

export type Transaction = {
  id: string;
  user_id: string;
  type: TransactionType;
  amount: number;
  category: string;
  note: string | null;
  transaction_date: string;
  payment_method: string | null;
  created_at: string;
};

export type Budget = {
  id: string;
  user_id: string;
  category: string;
  month: string;
  monthly_limit: number;
  created_at: string;
};

export type EmailReport = {
  id: string;
  user_id: string;
  month: string;
  recipient_email: string;
  status: "draft" | "queued" | "sent" | "failed";
  payload: Record<string, unknown> | null;
  created_at: string;
  sent_at: string | null;
};

export type AiInsight = {
  id: string;
  user_id: string;
  month: string;
  insight: FinancialInsight;
  prompt_version: string;
  created_at: string;
};

export type FinancialInsight = {
  summary: string;
  biggestExpenseCategory: string;
  overspendingWarnings: string[];
  savingTips: string[];
  predictedEndOfMonthBalance: number;
  confidence: "low" | "medium" | "high";
};
