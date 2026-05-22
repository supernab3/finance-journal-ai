"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getDictionary, translateFieldErrors } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";
import { transactionSchema, type ActionState } from "@/lib/validation";

function transactionPayload(formData: FormData) {
  return {
    type: formData.get("type"),
    amount: formData.get("amount"),
    category: formData.get("category"),
    note: formData.get("note"),
    transaction_date: formData.get("transaction_date"),
    payment_method: formData.get("payment_method"),
  };
}

export async function createTransactionAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const parsed = transactionSchema.safeParse(transactionPayload(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: t.actions.fixHighlightedFields,
      fieldErrors: translateFieldErrors(parsed.error.flatten().fieldErrors, locale),
    };
  }

  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("transactions").insert({
    ...parsed.data,
    user_id: user.id,
  });

  if (error) {
    return { ok: false, message: t.actions.transactionSaveFailed };
  }

  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/reports");
  redirect("/transactions");
}

export async function updateTransactionAction(
  id: string,
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const parsed = transactionSchema.safeParse(transactionPayload(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: t.actions.fixHighlightedFields,
      fieldErrors: translateFieldErrors(parsed.error.flatten().fieldErrors, locale),
    };
  }

  const { supabase, user } = await requireUser();
  const { error } = await supabase
    .from("transactions")
    .update(parsed.data)
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { ok: false, message: t.actions.transactionUpdateFailed };
  }

  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/reports");
  redirect("/transactions");
}

export async function deleteTransactionAction(id: string) {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { supabase, user } = await requireUser();
  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(t.actions.transactionDeleteFailed);
  }

  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/reports");
}
