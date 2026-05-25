"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCompactCurrency, formatCurrency } from "@/lib/finance";
import type { TranslationDictionary } from "@/lib/i18n";

type ReportsChartsProps = {
  currency: string;
  dailyCashflow: { date: string; income: number; expense: number; net: number }[];
  categories: { name: string; value: number }[];
  labels: TranslationDictionary["charts"];
  categoryLabels: TranslationDictionary["categories"];
  isLoading?: boolean;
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

const categoryAxisTick = {
  fill: "oklch(0.78 0.02 240 / 0.78)",
  fontSize: 11,
  fontWeight: 500,
};

function truncateAxisLabel(value: string) {
  return value.length > 14 ? `${value.slice(0, 13)}...` : value;
}

function CategorySpendingTooltip({
  active,
  payload,
  currency,
  labels,
}: TooltipContentProps & {
  currency: string;
  labels: TranslationDictionary["charts"];
}) {
  const entry = payload?.[0];

  if (!active || !entry) {
    return null;
  }

  const name = String(entry.payload?.name ?? entry.name ?? labels.categorySpending);
  const value = Number(entry.value ?? 0);

  return (
    <div className="max-w-[min(15rem,calc(100vw-2rem))] rounded-xl border border-primary/25 bg-[#071113]/95 px-3.5 py-3 text-left shadow-2xl shadow-primary/20 backdrop-blur-xl">
      <p className="truncate text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {labels.categorySpending}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{name}</p>
      <div className="mt-2 flex items-center justify-between gap-4">
        <span className="text-xs text-muted-foreground">{labels.value}</span>
        <span className="text-sm font-semibold text-primary">{formatCurrency(value, currency)}</span>
      </div>
    </div>
  );
}

function CategorySpendingSkeleton() {
  return (
    <Card className="soft-panel min-w-0 overflow-visible border-primary/15 bg-card/80 shadow-2xl shadow-primary/5 backdrop-blur-xl">
      <CardHeader className="pb-1">
        <Skeleton className="h-5 w-36 bg-white/10" />
      </CardHeader>
      <CardContent className="px-4 pb-4 sm:px-5">
        <div className="space-y-4 rounded-2xl border border-white/10 bg-black/15 p-4">
          {[76, 62, 88, 48, 70].map((width) => (
            <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3" key={width}>
              <Skeleton className="h-3 rounded-full bg-white/10" />
              <Skeleton className="h-5 rounded-full bg-primary/15" style={{ width: `${width}%` }} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function ReportsCharts({
  currency,
  dailyCashflow,
  categories,
  labels,
  categoryLabels,
  isLoading = false,
}: ReportsChartsProps) {
  const categoryData = categories.slice(0, 8).map((entry) => ({
    ...entry,
    name: categoryLabels[entry.name] ?? entry.name,
  }));
  const chartName = (name: unknown) => labels[String(name) as keyof typeof labels] ?? name;
  const hasCategoryData = categoryData.length > 0;
  const categoryChartHeight = Math.min(300, Math.max(218, categoryData.length * 36 + 82));
  const categoryBarSize = categoryData.length <= 3 ? 22 : 16;

  return (
    <div className="grid gap-4">
      <Card className="soft-panel min-w-0 overflow-hidden">
        <CardHeader>
          <CardTitle>{labels.netCashflowTrend}</CardTitle>
        </CardHeader>
        <CardContent className="h-72 px-2 sm:h-80 sm:px-6">
          <ResponsiveContainer
            width="100%"
            height="100%"
            minWidth={0}
            minHeight={0}
            debounce={40}
          >
            <LineChart data={dailyCashflow} margin={{ left: 0, right: 8 }}>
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
                formatter={(value, name) => [formatCurrency(Number(value), currency), chartName(name)]}
              />
              <Legend formatter={(value) => chartName(value)} />
              <Line type="monotone" dataKey="income" stroke="var(--chart-1)" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="expense" stroke="var(--chart-4)" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="net" stroke="var(--chart-2)" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {isLoading ? (
        <CategorySpendingSkeleton />
      ) : (
        <Card className="soft-panel min-w-0 overflow-visible border-primary/15 bg-card/80 shadow-2xl shadow-primary/5 backdrop-blur-xl transition-all duration-300 hover:border-primary/25 hover:shadow-primary/10">
          <CardHeader className="pb-1">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground sm:text-base">
              <span className="grid size-8 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary shadow-lg shadow-primary/10">
                <BarChart3 className="size-4" aria-hidden="true" />
              </span>
              {labels.categorySpending}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-4 sm:px-5">
            {hasCategoryData ? (
              <div
                className="animate-in fade-in-0 slide-in-from-bottom-2 relative touch-pan-y rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top_right,oklch(0.72_0.16_165_/_0.12),transparent_34%),linear-gradient(180deg,oklch(0.16_0.025_240_/_0.7),oklch(0.09_0.018_240_/_0.55))] p-2.5 shadow-inner shadow-white/5 duration-500 sm:p-3"
                role="img"
                aria-label={labels.categorySpending}
                style={{ height: categoryChartHeight }}
              >
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                  minWidth={0}
                  minHeight={0}
                  debounce={40}
                >
                  <BarChart
                    data={categoryData}
                    layout="vertical"
                    margin={{ top: 8, right: 12, bottom: 2, left: 0 }}
                    barCategoryGap={categoryData.length <= 3 ? "34%" : "26%"}
                  >
                    <defs>
                      <linearGradient id="categorySpendGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="oklch(0.58 0.14 178)" stopOpacity={0.55} />
                        <stop offset="58%" stopColor="oklch(0.75 0.16 165)" stopOpacity={0.92} />
                        <stop offset="100%" stopColor="oklch(0.88 0.14 145)" stopOpacity={0.98} />
                      </linearGradient>
                      <linearGradient id="categorySpendActiveGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="oklch(0.62 0.16 178)" stopOpacity={0.7} />
                        <stop offset="100%" stopColor="oklch(0.9 0.16 145)" stopOpacity={1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="oklch(1 0 0 / 8%)"
                      strokeDasharray="3 8"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      axisLine={false}
                      tickLine={false}
                      tick={categoryAxisTick}
                      tickMargin={8}
                      minTickGap={14}
                      domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.12)]}
                      tickFormatter={(value) => formatCompactCurrency(Number(value), currency)}
                    />
                    <YAxis
                      dataKey="name"
                      type="category"
                      axisLine={false}
                      tickLine={false}
                      tick={categoryAxisTick}
                      tickMargin={8}
                      width={92}
                      tickFormatter={(value) => truncateAxisLabel(String(value))}
                    />
                    <Tooltip
                      allowEscapeViewBox={{ x: true, y: true }}
                      content={(props) => (
                        <CategorySpendingTooltip {...props} currency={currency} labels={labels} />
                      )}
                      cursor={{ fill: "oklch(0.78 0.16 165 / 0.07)" }}
                      offset={10}
                      wrapperStyle={{
                        ...tooltipWrapperStyle,
                        pointerEvents: "none",
                        zIndex: 40,
                      }}
                    />
                    <Bar
                      dataKey="value"
                      fill="url(#categorySpendGradient)"
                      radius={[0, 999, 999, 0]}
                      barSize={categoryBarSize}
                      isAnimationActive
                      animationDuration={650}
                      animationEasing="ease-out"
                      activeBar={{
                        fill: "url(#categorySpendActiveGradient)",
                        stroke: "oklch(0.9 0.14 145 / 0.4)",
                        strokeWidth: 1,
                      }}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill="url(#categorySpendGradient)"
                          opacity={Math.max(0.58, 1 - index * 0.045)}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="grid min-h-[13.5rem] place-items-center rounded-2xl border border-dashed border-white/12 bg-black/15 px-5 text-center">
                <div>
                  <div className="mx-auto grid size-11 place-items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <BarChart3 className="size-5" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm font-medium text-foreground">{labels.noExpenseCategories}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{labels.addTransactions}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
