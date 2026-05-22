import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeDollarSign,
  PiggyBank,
  Plus,
  ReceiptText,
} from "lucide-react";
import { DashboardCharts, IncomeExpenseChart } from "@/components/charts/dashboard-charts";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { buildAnalytics, currentMonthValue, formatCurrency, getMonthRange } from "@/lib/finance";
import { requireUser } from "@/lib/auth";
import { fetchBudgets, fetchProfile, fetchTransactions } from "@/lib/data";
import {
  getDictionary,
  interpolate,
  translateCategory,
  translatePaymentMethod,
} from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

export default async function DashboardPage() {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { supabase, user } = await requireUser();
  const profile = await fetchProfile(supabase, user);
  const month = currentMonthValue();
  const { label } = getMonthRange(month, locale);
  const [transactions, budgets] = await Promise.all([
    fetchTransactions(supabase, user.id, { month }),
    fetchBudgets(supabase, user.id, month),
  ]);
  const analytics = buildAnalytics(transactions, budgets);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={label}
        title={t.dashboard.title}
        description={t.dashboard.description}
        action={
          <Button asChild>
            <Link href="/transactions/new">
              <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
              {t.common.addTransaction}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t.dashboard.currentBalance}
          value={formatCurrency(analytics.balance, DEFAULT_CURRENCY)}
          detail={t.dashboard.currentBalanceDetail}
          icon={BadgeDollarSign}
        />
        <StatCard
          label={t.dashboard.monthlyIncome}
          value={formatCurrency(analytics.monthlyIncome, DEFAULT_CURRENCY)}
          detail={t.dashboard.monthlyIncomeDetail}
          icon={ArrowUpRight}
          tone="income"
        />
        <StatCard
          label={t.dashboard.monthlyExpense}
          value={formatCurrency(analytics.monthlyExpense, DEFAULT_CURRENCY)}
          detail={interpolate(t.dashboard.topCategory, {
            category: translateCategory(t, analytics.topSpendingCategory),
          })}
          icon={ArrowDownRight}
          tone="expense"
        />
        <StatCard
          label={t.dashboard.netSavings}
          value={formatCurrency(analytics.netSavings, DEFAULT_CURRENCY)}
          detail={interpolate(t.dashboard.goal, {
            amount: formatCurrency(profile.monthly_savings_goal, DEFAULT_CURRENCY),
          })}
          icon={PiggyBank}
          tone={analytics.netSavings >= profile.monthly_savings_goal ? "income" : "warning"}
        />
      </div>

      <DashboardCharts
        analytics={analytics}
        currency={DEFAULT_CURRENCY}
        labels={t.charts}
        categoryLabels={t.categories}
      />

      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="soft-panel">
          <CardHeader>
            <CardTitle>{t.dashboard.budgetTracking}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {analytics.budgetUsage.length ? (
              analytics.budgetUsage.slice(0, 5).map((budget) => (
                <div key={budget.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium">{translateCategory(t, budget.category)}</span>
                    <span className="text-muted-foreground">
                      {formatCurrency(budget.spent, DEFAULT_CURRENCY)} /{" "}
                      {formatCurrency(budget.limit, DEFAULT_CURRENCY)}
                    </span>
                  </div>
                  <Progress value={Math.min(budget.percent, 100)} className="h-2 bg-white/10" />
                  <p className="text-xs text-muted-foreground">
                    {budget.remaining >= 0
                      ? interpolate(t.dashboard.remaining, {
                          amount: formatCurrency(budget.remaining, DEFAULT_CURRENCY),
                        })
                      : interpolate(t.dashboard.overBudget, {
                          amount: formatCurrency(Math.abs(budget.remaining), DEFAULT_CURRENCY),
                        })}
                  </p>
                </div>
              ))
            ) : (
              <EmptyState
                icon={PiggyBank}
                title={t.dashboard.noBudgetsTitle}
                description={t.dashboard.noBudgetsDescription}
                action={
                  <Button asChild size="sm">
                    <Link href="/budgets">{t.dashboard.createBudget}</Link>
                  </Button>
                }
              />
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <IncomeExpenseChart
            analytics={analytics}
            currency={DEFAULT_CURRENCY}
            labels={t.charts}
            categoryLabels={t.categories}
          />
          <Card className="soft-panel">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>{t.dashboard.recentJournal}</CardTitle>
              <Button asChild variant="ghost" size="sm">
                <Link href="/transactions">{t.dashboard.viewAll}</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {transactions.slice(0, 5).length ? (
                transactions.slice(0, 5).map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] p-3"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        {translateCategory(t, transaction.category)}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {transaction.note ||
                          (transaction.payment_method
                            ? translatePaymentMethod(t, transaction.payment_method)
                            : t.common.noNote)}
                      </p>
                    </div>
                    <Badge
                      variant={transaction.type === "income" ? "default" : "secondary"}
                      className={transaction.type === "income" ? "bg-primary text-primary-foreground" : ""}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount, DEFAULT_CURRENCY)}
                    </Badge>
                  </div>
                ))
              ) : (
                <EmptyState
                  icon={ReceiptText}
                  title={t.dashboard.noTransactionsTitle}
                  description={t.dashboard.noTransactionsDescription}
                  action={
                    <Button asChild size="sm">
                      <Link href="/transactions/new">{t.common.addTransaction}</Link>
                    </Button>
                  }
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
