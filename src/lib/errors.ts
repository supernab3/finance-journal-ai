import { NextResponse } from "next/server";

export function getErrorMessage(error: unknown, fallback = "Something went wrong.") {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function getPublicErrorMessage(error: unknown, fallback: string) {
  const message = getErrorMessage(error, fallback);

  if (
    message.includes("Supabase is not configured") ||
    message.includes("server secret") ||
    message.includes("GEMINI_API_KEY")
  ) {
    return message;
  }

  return fallback;
}

export function jsonError(message: string, status = 500, code = "server_error") {
  return NextResponse.json({ error: message, code }, { status });
}

export async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string) {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => reject(new Error(`${label} timed out.`)), timeoutMs);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timeout) {
      clearTimeout(timeout);
    }
  }
}
