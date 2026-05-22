import { NextResponse } from "next/server";
import { getSessionUser, isMissingSessionError } from "@/lib/auth";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { fetchBudgets, fetchTransactions } from "@/lib/data";
import { getPublicErrorMessage, jsonError } from "@/lib/errors";
import { buildAnalytics, getMonthRange, monthToDate } from "@/lib/finance";
import { getDictionary } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";
import { emailReportSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { supabase, user, authError } = await getSessionUser();

  if (authError && !isMissingSessionError(authError)) {
    return jsonError(t.errors.unableToValidateSession, 503, "auth_unavailable");
  }

  if (!user) {
    return jsonError(t.errors.unauthorized, 401, "unauthorized");
  }

  const body = await request.json().catch(() => ({}));
  const parsed = emailReportSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: t.errors.invalidRequest, fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { month, recipient_email } = parsed.data;
  let analytics;

  try {
    const [transactions, budgets] = await Promise.all([
      fetchTransactions(supabase, user.id, { month }),
      fetchBudgets(supabase, user.id, month),
    ]);
    analytics = buildAnalytics(transactions, budgets);
  } catch (error) {
    return jsonError(
      getPublicErrorMessage(error, t.actions.emailPrepareFailed),
      502,
      "finance_data_unavailable",
    );
  }

  const { label } = getMonthRange(month, locale);

  const payload = {
    label,
    currency: DEFAULT_CURRENCY,
    summary: {
      income: analytics.monthlyIncome,
      expense: analytics.monthlyExpense,
      netSavings: analytics.netSavings,
      topSpendingCategory: analytics.topSpendingCategory,
    },
    categories: analytics.expenseByCategory,
    budgets: analytics.budgetUsage,
  };

  const { data, error } = await supabase
    .from("email_reports")
    .insert({
      user_id: user.id,
      month: monthToDate(month),
      recipient_email,
      status: "draft",
      payload,
    })
    .select("id,status")
    .single();

  if (error) {
    return jsonError(t.actions.emailSaveFailed, 500, "report_save_failed");
  }

  return NextResponse.json({
    report: data,
    message: t.actions.emailPrepared,
  });
}
