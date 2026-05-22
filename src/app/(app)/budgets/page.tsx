import { Target } from "lucide-react";
import { BudgetForm } from "@/components/budgets/budget-form";
import { DeleteBudgetButton } from "@/components/budgets/delete-budget-button";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { upsertBudgetAction } from "@/app/(app)/budgets/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { requireUser } from "@/lib/auth";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { fetchBudgets, fetchTransactions } from "@/lib/data";
import { buildAnalytics, currentMonthValue, formatCurrency, getMonthRange } from "@/lib/finance";
import { getDictionary, interpolate, translateCategory } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

type BudgetsPageProps = {
  searchParams: Promise<{ month?: string }>;
};

export default async function BudgetsPage({ searchParams }: BudgetsPageProps) {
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
        title={t.budgets.title}
        description={t.budgets.description}
      />

      <Card className="soft-panel">
        <CardHeader>
          <CardTitle>{t.budgets.createOrUpdate}</CardTitle>
        </CardHeader>
        <CardContent>
          <BudgetForm action={upsertBudgetAction} month={month} />
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {analytics.budgetUsage.length ? (
          analytics.budgetUsage.map((budget) => (
            <Card key={budget.id} className="soft-panel">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold">{translateCategory(t, budget.category)}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {interpolate(t.budgets.spentFrom, {
                        spent: formatCurrency(budget.spent, DEFAULT_CURRENCY),
                        limit: formatCurrency(budget.limit, DEFAULT_CURRENCY),
                      })}
                    </p>
                  </div>
                  <DeleteBudgetButton id={budget.id} label={t.budgets.deleteBudget} />
                </div>
                <Progress value={Math.min(budget.percent, 100)} className="mt-5 h-2 bg-white/10" />
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {interpolate(t.budgets.percentUsed, {
                      percent: budget.percent.toFixed(0),
                    })}
                  </span>
                  <span>
                    {budget.remaining >= 0
                      ? interpolate(t.budgets.left, {
                          amount: formatCurrency(budget.remaining, DEFAULT_CURRENCY),
                        })
                      : interpolate(t.budgets.over, {
                          amount: formatCurrency(Math.abs(budget.remaining), DEFAULT_CURRENCY),
                        })}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="md:col-span-2">
            <EmptyState
              icon={Target}
              title={t.budgets.noBudgetsTitle}
              description={t.budgets.noBudgetsDescription}
            />
          </div>
        )}
      </div>
    </div>
  );
}
