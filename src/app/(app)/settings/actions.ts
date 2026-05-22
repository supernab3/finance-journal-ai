"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { getDictionary, translateFieldErrors } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";
import { profileSchema, type ActionState } from "@/lib/validation";

export async function updateProfileAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const parsed = profileSchema.safeParse({
    full_name: formData.get("full_name"),
    currency: DEFAULT_CURRENCY,
    monthly_savings_goal: formData.get("monthly_savings_goal"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: t.actions.fixProfileFields,
      fieldErrors: translateFieldErrors(parsed.error.flatten().fieldErrors, locale),
    };
  }

  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    email: user.email,
    full_name: parsed.data.full_name || null,
    currency: DEFAULT_CURRENCY,
    monthly_savings_goal: parsed.data.monthly_savings_goal,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return { ok: false, message: t.actions.settingsSaveFailed };
  }

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  return { ok: true, message: t.actions.settingsSaved };
}

export async function signOutAction() {
  const { supabase } = await requireUser();
  await supabase.auth.signOut();
  redirect("/login");
}
