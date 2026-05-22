import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export function isMissingSessionError(error: unknown) {
  if (!(error instanceof Error)) {
    return false;
  }

  return (
    error.name === "AuthSessionMissingError" ||
    error.message.toLowerCase().includes("auth session missing") ||
    error.message.toLowerCase().includes("session missing")
  );
}

export async function getSessionUser() {
  const supabase = await createClient();

  const cookieStore = await cookies();
  const hasSupabaseAuthCookie = cookieStore
    .getAll()
    .some((cookie) => cookie.name.startsWith("sb-") && cookie.name.includes("auth-token"));

  if (!hasSupabaseAuthCookie) {
    return { supabase, user: null, authError: null };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return { supabase, user, authError: error };
}

export async function requireUser() {
  const { supabase, user, authError } = await getSessionUser();

  if (authError && !isMissingSessionError(authError)) {
    throw new Error("Unable to validate your session. Please try again.");
  }

  if (!user) {
    redirect("/login");
  }

  return { supabase, user };
}
