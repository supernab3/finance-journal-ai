"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { monthToDate } from "@/lib/finance";
import { getDictionary, translateFieldErrors } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";
import { budgetSchema, type ActionState } from "@/lib/validation";

function budgetPayload(formData: FormData) {
  return {
    category: formData.get("category"),
    month: formData.get("month"),
    monthly_limit: formData.get("monthly_limit"),
  };
}

export async function upsertBudgetAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const parsed = budgetSchema.safeParse(budgetPayload(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: t.actions.fixBudgetFields,
      fieldErrors: translateFieldErrors(parsed.error.flatten().fieldErrors, locale),
    };
  }

  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("budgets").upsert(
    {
      user_id: user.id,
      category: parsed.data.category,
      month: monthToDate(parsed.data.month),
      monthly_limit: parsed.data.monthly_limit,
    },
    { onConflict: "user_id,category,month" },
  );

  if (error) {
    return { ok: false, message: t.actions.budgetSaveFailed };
  }

  revalidatePath("/budgets");
  revalidatePath("/dashboard");
  revalidatePath("/ai");

  return { ok: true, message: t.actions.budgetSaved };
}

export async function deleteBudgetAction(id: string) {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("budgets").delete().eq("id", id).eq("user_id", user.id);

  if (error) {
    throw new Error(t.actions.budgetDeleteFailed);
  }

  revalidatePath("/budgets");
  revalidatePath("/dashboard");
}
