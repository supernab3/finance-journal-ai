"use client";

import { useState } from "react";
import { Bot, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/components/i18n-provider";
import type { AiInsight, FinancialInsight } from "@/lib/types";
import { currentMonthValue, formatCurrency } from "@/lib/finance";
import { translateCategory } from "@/lib/i18n";

type AiAssistantPanelProps = {
  latestInsights: AiInsight[];
  currency: string;
};

export function AiAssistantPanel({ latestInsights, currency }: AiAssistantPanelProps) {
  const { locale, t } = useTranslation();
  const [month, setMonth] = useState(currentMonthValue());
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<FinancialInsight | null>(
    latestInsights[0]?.insight ?? null,
  );

  async function generateInsight() {
    setLoading(true);
    try {
      const response = await fetch("/api/ai/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ month, language: locale }),
      });
      const payload = (await response.json()) as {
        insight?: FinancialInsight;
        fallback?: FinancialInsight;
        error?: string;
      };

      if (!response.ok) {
        if (payload.fallback) {
          setInsight(payload.fallback);
        }
        throw new Error(payload.error || t.ai.failed);
      }

      if (payload.insight) {
        setInsight(payload.insight);
        toast.success(t.ai.generated);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t.ai.failed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
      <Card className="soft-panel">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" aria-hidden="true" />
            {t.ai.cardTitle}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Input
              type="month"
              value={month}
              onChange={(event) => setMonth(event.target.value)}
              className="bg-white/5"
            />
            <Button onClick={generateInsight} disabled={loading} className="h-10">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" aria-hidden="true" />
              )}
              {t.ai.generate}
            </Button>
          </div>

          {insight ? (
            <div className="space-y-4">
              <div className="rounded-lg border border-primary/20 bg-primary/10 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <Badge className="bg-primary text-primary-foreground">
                    {t.ai.confidence.replace("{level}", t.confidence[insight.confidence])}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {t.ai.predictedBalance}{" "}
                    <span className="font-semibold text-foreground">
                      {formatCurrency(insight.predictedEndOfMonthBalance, currency)}
                    </span>
                  </span>
                </div>
                <p className="text-sm leading-6">{insight.summary}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <h3 className="text-sm font-semibold">{t.ai.biggestExpenseCategory}</h3>
                  <p className="mt-2 text-lg font-semibold text-orange-300">
                    {translateCategory(t, insight.biggestExpenseCategory)}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <h3 className="text-sm font-semibold">{t.ai.warnings}</h3>
                  <ul className="mt-2 space-y-2 text-sm leading-6 text-muted-foreground">
                    {(insight.overspendingWarnings.length
                      ? insight.overspendingWarnings
                      : [t.ai.noWarnings]
                    ).map((warning) => (
                      <li key={warning}>{warning}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <h3 className="text-sm font-semibold">{t.ai.savingTips}</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  {insight.savingTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-white/15 p-8 text-center text-sm text-muted-foreground">
              {t.ai.emptyPrompt}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="soft-panel">
        <CardHeader>
          <CardTitle>{t.ai.recentInsights}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {latestInsights.length ? (
            latestInsights.map((item) => (
              <button
                key={item.id}
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] p-4 text-left hover:bg-white/[0.07]"
                onClick={() => setInsight(item.insight)}
                type="button"
              >
                <p className="text-sm font-medium">{item.month.slice(0, 7)}</p>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                  {item.insight.summary}
                </p>
              </button>
            ))
          ) : (
            <p className="rounded-lg border border-dashed border-white/15 p-6 text-sm leading-6 text-muted-foreground">
              {t.ai.recentEmpty}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
