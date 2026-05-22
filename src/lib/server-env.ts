const forbiddenPublicServerSecrets = [
  "NEXT_PUBLIC_GEMINI_API_KEY",
  "NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY",
  "NEXT_PUBLIC_SUPABASE_SECRET_KEY",
] as const;

export function assertNoPublicServerSecrets() {
  const leakedNames = forbiddenPublicServerSecrets.filter((name) => Boolean(process.env[name]));

  if (leakedNames.length) {
    throw new Error(
      `Server secret env vars must not use NEXT_PUBLIC_: ${leakedNames.join(", ")}.`,
    );
  }
}

export function getGeminiApiKey() {
  assertNoPublicServerSecrets();
  return process.env.GEMINI_API_KEY;
}

export function getGeminiModel() {
  return process.env.GEMINI_MODEL || "gemini-2.5-flash";
}
