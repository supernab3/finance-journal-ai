import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { getSessionUser, isMissingSessionError } from "@/lib/auth";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { fetchBudgets, fetchTransactions } from "@/lib/data";
import { getPublicErrorMessage, jsonError, withTimeout } from "@/lib/errors";
import { fallbackInsight, getMonthRange, monthToDate } from "@/lib/finance";
import { getDictionary, normalizeLocale } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";
import { getGeminiApiKey, getGeminiModel } from "@/lib/server-env";
import { aiRequestSchema, financialInsightSchema } from "@/lib/validation";

export const runtime = "nodejs";

const insightJsonSchema = {
  type: "object",
  properties: {
    summary: {
      type: "string",
      description: "A concise monthly spending behavior summary.",
    },
    biggestExpenseCategory: {
      type: "string",
      description: "The category with the highest expense total.",
    },
    overspendingWarnings: {
      type: "array",
      items: { type: "string" },
      description: "Budget or spending warnings. Return an empty array if none exist.",
    },
    savingTips: {
      type: "array",
      items: { type: "string" },
      minItems: 3,
      maxItems: 5,
      description: "Specific saving tips based on the user's transaction history.",
    },
    predictedEndOfMonthBalance: {
      type: "number",
      description: "Predicted month-end balance using the user's observed cashflow.",
    },
    confidence: {
      type: "string",
      enum: ["low", "medium", "high"],
      description: "Confidence level based on amount of available transaction data.",
    },
  },
  required: [
    "summary",
    "biggestExpenseCategory",
    "overspendingWarnings",
    "savingTips",
    "predictedEndOfMonthBalance",
    "confidence",
  ],
  additionalProperties: false,
};

export async function POST(request: Request) {
  const { supabase, user, authError } = await getSessionUser();

  if (authError && !isMissingSessionError(authError)) {
    const locale = await getCurrentLocale();
    return jsonError(getDictionary(locale).errors.unableToValidateSession, 503, "auth_unavailable");
  }

  if (!user) {
    const locale = await getCurrentLocale();
    return jsonError(getDictionary(locale).errors.unauthorized, 401, "unauthorized");
  }

  const body = await request.json().catch(() => ({}));
  const parsed = aiRequestSchema.safeParse(body);

  const cookieLocale = await getCurrentLocale();
  const locale = normalizeLocale(
    parsed.success ? parsed.data.language ?? cookieLocale : cookieLocale,
  );
  const t = getDictionary(locale);

  if (!parsed.success) {
    return NextResponse.json(
      { error: t.errors.invalidRequest, fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const apiKey = getGeminiApiKey();
  const month = parsed.data.month;
  const { label } = getMonthRange(month, locale);
  let transactions;
  let budgets;

  try {
    [transactions, budgets] = await Promise.all([
      fetchTransactions(supabase, user.id, { month }),
      fetchBudgets(supabase, user.id, month),
    ]);
  } catch (error) {
    return jsonError(
      getPublicErrorMessage(error, t.errors.unableToLoadFinanceData),
      502,
      "finance_data_unavailable",
    );
  }

  if (!apiKey) {
    return NextResponse.json(
      {
        error: t.errors.geminiMissing,
        fallback: fallbackInsight(transactions, budgets, DEFAULT_CURRENCY, locale),
      },
      { status: 503 },
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const prompt = [
    `You are Finance Journal AI, a careful personal finance behavior analyst.`,
    `Analyze ${label} for a user whose preferred currency is ${DEFAULT_CURRENCY}.`,
    `Any money values in text must use Indonesian Rupiah formatting, for example Rp5.000.000.`,
    `Selected response language: ${t.ai.responseLanguageName}.`,
    t.ai.promptLanguageInstruction,
    `Keep JSON property names and confidence enum values in English exactly as required by the schema.`,
    `Return only JSON that matches the provided schema.`,
    `Transactions: ${JSON.stringify(transactions)}`,
    `Budgets: ${JSON.stringify(budgets)}`,
    `Tasks: summarize monthly spending, detect the biggest expense category, warn about overspending, suggest saving tips, and predict end-of-month balance.`,
  ].join("\n");

  try {
    const response = await withTimeout(
      ai.models.generateContent({
        model: getGeminiModel(),
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseJsonSchema: insightJsonSchema,
        },
      }),
      25_000,
      "Gemini insight generation",
    );

    const insight = financialInsightSchema.parse(JSON.parse(response.text ?? "{}"));

    const { error } = await supabase.from("ai_insights").insert({
      user_id: user.id,
      month: monthToDate(month),
      insight,
      prompt_version: "finance-journal-ai-v1",
    });

    if (error) {
      return jsonError(t.errors.insightSaveFailed, 500, "insight_save_failed");
    }

    return NextResponse.json({ insight });
  } catch (error) {
    return NextResponse.json(
      {
        error: getPublicErrorMessage(error, t.errors.geminiFailed),
        fallback: fallbackInsight(transactions, budgets, DEFAULT_CURRENCY, locale),
      },
      { status: 502 },
    );
  }
}
