import { BarChart3, Mail } from "lucide-react";
import { ReportsCharts } from "@/components/charts/reports-charts";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { fetchBudgets, fetchTransactions } from "@/lib/data";
import { buildAnalytics, currentMonthValue, formatCurrency, getMonthRange } from "@/lib/finance";
import { getDictionary } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

type ReportsPageProps = {
  searchParams: Promise<{ month?: string }>;
};

export default async function ReportsPage({ searchParams }: ReportsPageProps) {
  const params = await searchParams;
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const month = params.month || currentMonthValue();
  const { label } = getMonthRange(month, locale);
  const { supabase, user } = await requireUser();
  const [transactions, budgets] = await Promise.all([
    fetchTransactions(supabase, user.id, { month }),
    fetchBudgets(supabase, user.id, month),
  ]);
  const analytics = buildAnalytics(transactions, budgets);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={label}
        title={t.reports.title}
        description={t.reports.description}
        action={
          <form action="/reports" className="flex gap-2">
            <input
              type="month"
              name="month"
              defaultValue={month}
              className="h-10 rounded-md border border-input bg-white/5 px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" variant="outline" className="border-white/10 bg-white/5">
              {t.common.view}
            </Button>
          </form>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label={t.reports.income}
          value={formatCurrency(analytics.monthlyIncome, DEFAULT_CURRENCY)}
          icon={BarChart3}
          tone="income"
        />
        <StatCard
          label={t.reports.expense}
          value={formatCurrency(analytics.monthlyExpense, DEFAULT_CURRENCY)}
          icon={BarChart3}
          tone="expense"
        />
        <StatCard
          label={t.reports.savingsRate}
          value={
            analytics.monthlyIncome
              ? `${Math.round((analytics.netSavings / analytics.monthlyIncome) * 100)}%`
              : "0%"
          }
          icon={BarChart3}
          detail={t.reports.savingsRateDetail}
        />
      </div>

      {transactions.length ? (
        <ReportsCharts
          currency={DEFAULT_CURRENCY}
          dailyCashflow={analytics.dailyCashflow}
          categories={analytics.expenseByCategory}
          labels={t.charts}
          categoryLabels={t.categories}
        />
      ) : (
        <EmptyState
          icon={BarChart3}
          title={t.reports.noReportTitle}
          description={t.reports.noReportDescription}
        />
      )}

      <Card className="soft-panel">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold">{t.reports.emailIntegration}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.reports.emailDescription}
            </p>
          </div>
          <Button variant="outline" className="border-white/10 bg-white/5" disabled>
            <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
            {t.common.prepared}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
