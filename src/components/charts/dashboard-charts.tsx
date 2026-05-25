"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardAnalytics } from "@/lib/finance";
import { formatCompactCurrency, formatCurrency } from "@/lib/finance";
import type { TranslationDictionary } from "@/lib/i18n";

const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

type DashboardChartsProps = {
  analytics: DashboardAnalytics;
  currency: string;
  labels: TranslationDictionary["charts"];
  categoryLabels: TranslationDictionary["categories"];
};

const tooltipStyle = {
  background: "oklch(0.16 0.02 240)",
  border: "1px solid oklch(1 0 0 / 12%)",
  borderRadius: "10px",
  color: "white",
};

const tooltipWrapperStyle = {
  maxWidth: "calc(100vw - 3rem)",
};

const compactAxisTick = {
  fontSize: 11,
};

const premiumAxisTick = {
  fill: "oklch(0.78 0.02 240 / 0.78)",
  fontSize: 11,
  fontWeight: 500,
};

function IncomeExpenseTooltip({
  active,
  payload,
  labels,
  currency,
}: TooltipContentProps & {
  labels: TranslationDictionary["charts"];
  currency: string;
}) {
  const entry = payload?.[0];

  if (!active || !entry) {
    return null;
  }

  const name = String(entry.payload?.name ?? entry.name ?? labels.value);
  const value = Number(entry.value ?? 0);

  return (
    <div className="max-w-[min(14rem,calc(100vw-2rem))] rounded-xl border border-primary/25 bg-[#071113]/95 px-3.5 py-3 text-left shadow-2xl shadow-primary/20 backdrop-blur-xl">
      <p className="truncate text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {labels.incomeVsExpense}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{name}</p>
      <p className="mt-2 text-sm font-semibold text-primary">
        {formatCurrency(value, currency)}
      </p>
    </div>
  );
}

export function DashboardCharts({
  analytics,
  currency,
  labels,
  categoryLabels,
}: DashboardChartsProps) {
  const expenseByCategory = analytics.expenseByCategory.map((entry) => ({
    ...entry,
    name: categoryLabels[entry.name] ?? entry.name,
  }));

  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
      <Card className="soft-panel min-w-0 overflow-hidden">
        <CardHeader>
          <CardTitle>{labels.dailyCashflow}</CardTitle>
        </CardHeader>
        <CardContent className="h-64 px-2 sm:h-72 sm:px-6">
          {analytics.dailyCashflow.length ? (
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={0}
              minHeight={0}
              debounce={40}
            >
              <AreaChart data={analytics.dailyCashflow} margin={{ left: 0, right: 8 }}>
                <defs>
                  <linearGradient id="income" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="expense" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-4)" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="var(--chart-4)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 8%)" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="oklch(1 0 0 / 45%)"
                  tickLine={false}
                  axisLine={false}
                  tick={compactAxisTick}
                  minTickGap={12}
                />
                <YAxis
                  stroke="oklch(1 0 0 / 45%)"
                  tickLine={false}
                  axisLine={false}
                  tick={compactAxisTick}
                  tickFormatter={(value) => formatCompactCurrency(Number(value), currency)}
                  width={56}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  wrapperStyle={tooltipWrapperStyle}
                  formatter={(value, name) => [
                    formatCurrency(Number(value), currency),
                    labels[String(name) as keyof typeof labels] ?? name,
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="income"
                  stroke="var(--chart-1)"
                  fill="url(#income)"
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="expense"
                  stroke="var(--chart-4)"
                  fill="url(#expense)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              {labels.addTransactions}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="soft-panel min-w-0 overflow-hidden">
        <CardHeader>
          <CardTitle>{labels.expenseByCategory}</CardTitle>
        </CardHeader>
        <CardContent className="h-64 px-2 sm:h-72 sm:px-6">
          {analytics.expenseByCategory.length ? (
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={0}
              minHeight={0}
              debounce={40}
            >
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={3}
                  isAnimationActive={false}
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={tooltipStyle}
                  wrapperStyle={tooltipWrapperStyle}
                  formatter={(value) => [formatCurrency(Number(value), currency), labels.value]}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              {labels.noExpenseCategories}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function IncomeExpenseChart({ analytics, currency, labels }: DashboardChartsProps) {
  const incomeExpense = [
    {
      name: labels.income,
      value: analytics.monthlyIncome,
      fill: "url(#incomeExpenseIncome)",
    },
    {
      name: labels.expense,
      value: analytics.monthlyExpense,
      fill: "url(#incomeExpenseExpense)",
    },
  ];
  const hasData = incomeExpense.some((entry) => entry.value > 0);

  return (
    <Card className="soft-panel min-w-0 overflow-visible border-primary/15 bg-card/80 shadow-2xl shadow-primary/5 backdrop-blur-xl transition-all duration-300 hover:border-primary/25 hover:shadow-primary/10">
      <CardHeader className="pb-1">
        <CardTitle className="text-sm font-semibold text-foreground sm:text-base">
          {labels.incomeVsExpense}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-3 pb-4 sm:px-5">
        {hasData ? (
          <div
            className="animate-in fade-in-0 slide-in-from-bottom-2 relative h-60 touch-pan-y rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top_left,oklch(0.72_0.16_165_/_0.12),transparent_32%),linear-gradient(180deg,oklch(0.16_0.025_240_/_0.7),oklch(0.09_0.018_240_/_0.55))] p-2.5 shadow-inner shadow-white/5 duration-500 sm:h-64 sm:p-3"
            role="img"
            aria-label={labels.incomeVsExpense}
          >
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={40}>
              <BarChart data={incomeExpense} margin={{ top: 12, right: 8, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="incomeExpenseIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.82 0.16 158)" stopOpacity={1} />
                    <stop offset="100%" stopColor="oklch(0.63 0.16 178)" stopOpacity={0.78} />
                  </linearGradient>
                  <linearGradient id="incomeExpenseExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.73 0.18 38)" stopOpacity={1} />
                    <stop offset="100%" stopColor="oklch(0.61 0.2 28)" stopOpacity={0.82} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="oklch(1 0 0 / 8%)"
                  strokeDasharray="3 8"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={premiumAxisTick}
                  tickMargin={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={premiumAxisTick}
                  tickMargin={8}
                  tickFormatter={(value) => formatCompactCurrency(Number(value), currency)}
                  width={62}
                />
                <Tooltip
                  allowEscapeViewBox={{ x: true, y: true }}
                  content={(props) => (
                    <IncomeExpenseTooltip {...props} labels={labels} currency={currency} />
                  )}
                  cursor={{ fill: "oklch(0.78 0.16 165 / 0.07)", radius: 14 }}
                  offset={10}
                  wrapperStyle={{
                    ...tooltipWrapperStyle,
                    pointerEvents: "none",
                    zIndex: 40,
                  }}
                />
                <Bar
                  dataKey="value"
                  radius={[14, 14, 6, 6]}
                  barSize={72}
                  maxBarSize={88}
                  isAnimationActive
                  animationDuration={650}
                  animationEasing="ease-out"
                  activeBar={{
                    stroke: "oklch(0.9 0.14 145 / 0.45)",
                    strokeWidth: 1,
                  }}
                >
                  {incomeExpense.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="grid min-h-60 place-items-center rounded-2xl border border-dashed border-white/12 bg-black/15 px-5 text-center sm:min-h-64">
            <p className="text-sm text-muted-foreground">{labels.addTransactions}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
