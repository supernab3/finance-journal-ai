import type { SupabaseClient, User } from "@supabase/supabase-js";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { getMonthRange, normalizeBudget, normalizeTransaction } from "@/lib/finance";
import type { AiInsight, Budget, Profile, Transaction, TransactionType } from "@/lib/types";

type TransactionFilters = {
  month?: string;
  type?: TransactionType | "all";
  category?: string;
  limit?: number;
};

function throwDataError(action: string): never {
  throw new Error(`${action}. Check your connection and Supabase RLS configuration.`);
}

export async function fetchProfile(supabase: SupabaseClient, user: User): Promise<Profile> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    throwDataError("Unable to load profile");
  }

  if (!data) {
    return {
      id: user.id,
      email: user.email ?? null,
      full_name: user.user_metadata?.full_name ?? null,
      currency: DEFAULT_CURRENCY,
      monthly_savings_goal: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }

  return {
    id: String(data.id),
    email: data.email ? String(data.email) : user.email ?? null,
    full_name: data.full_name ? String(data.full_name) : null,
    currency: DEFAULT_CURRENCY,
    monthly_savings_goal: Number(data.monthly_savings_goal ?? 0),
    created_at: String(data.created_at),
    updated_at: String(data.updated_at),
  };
}

export async function fetchTransactions(
  supabase: SupabaseClient,
  userId: string,
  filters: TransactionFilters = {},
): Promise<Transaction[]> {
  const { start, end } = getMonthRange(filters.month);
  let query = supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .gte("transaction_date", start)
    .lt("transaction_date", end)
    .order("transaction_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (filters.type && filters.type !== "all") {
    query = query.eq("type", filters.type);
  }

  if (filters.category && filters.category !== "all") {
    query = query.eq("category", filters.category);
  }

  if (filters.limit) {
    query = query.limit(filters.limit);
  }

  const { data, error } = await query;

  if (error) {
    throwDataError("Unable to load transactions");
  }

  return (data ?? []).map((row) => normalizeTransaction(row as Record<string, unknown>));
}

export async function fetchTransactionById(
  supabase: SupabaseClient,
  userId: string,
  id: string,
): Promise<Transaction | null> {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throwDataError("Unable to load transaction");
  }

  return data ? normalizeTransaction(data as Record<string, unknown>) : null;
}

export async function fetchBudgets(
  supabase: SupabaseClient,
  userId: string,
  month?: string,
): Promise<Budget[]> {
  const { start } = getMonthRange(month);
  const { data, error } = await supabase
    .from("budgets")
    .select("*")
    .eq("user_id", userId)
    .eq("month", start)
    .order("category", { ascending: true });

  if (error) {
    throwDataError("Unable to load budgets");
  }

  return (data ?? []).map((row) => normalizeBudget(row as Record<string, unknown>));
}

export async function fetchLatestInsights(
  supabase: SupabaseClient,
  userId: string,
  limit = 5,
): Promise<AiInsight[]> {
  const { data, error } = await supabase
    .from("ai_insights")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throwDataError("Unable to load AI insights");
  }

  return (data ?? []).map((row) => ({
    id: String(row.id),
    user_id: String(row.user_id),
    month: String(row.month),
    insight: row.insight as AiInsight["insight"],
    prompt_version: String(row.prompt_version ?? "v1"),
    created_at: String(row.created_at),
  }));
}
