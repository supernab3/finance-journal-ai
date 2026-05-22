"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { BrandMark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "register";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { locale, t } = useTranslation();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("fullName") ?? "");

    try {
      const supabase = createClient();
      const result = isRegister
        ? await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName } },
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (result.error) {
        setError(
          locale === "id" && result.error.message.toLowerCase().includes("invalid")
            ? t.auth.invalidCredentials
            : result.error.message,
        );
        return;
      }

      toast.success(isRegister ? t.auth.accountCreated : t.auth.welcomeBack);
      router.replace("/dashboard");
      router.refresh();
    } catch (authError) {
      setError(
        authError instanceof Error
          ? authError.message
          : t.auth.genericFailure,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <BrandMark tagline={t.brand.tagline} />
        </div>
        <div className="mb-4 flex justify-end">
          <LanguageSwitcher />
        </div>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-2xl">
              {isRegister ? t.auth.registerTitle : t.auth.loginTitle}
            </CardTitle>
            <CardDescription>
              {isRegister ? t.auth.registerDescription : t.auth.loginDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error ? (
              <Alert variant="destructive" className="mb-5">
                <AlertTitle>{t.auth.authenticationError}</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}
            <form
              action={isRegister ? "/register" : "/login"}
              className="space-y-4"
              method="post"
              onSubmit={handleSubmit}
            >
              {isRegister ? (
                <div className="space-y-2">
                  <Label htmlFor="fullName">{t.auth.fullName}</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    placeholder={t.auth.fullNamePlaceholder}
                    className="bg-white/5"
                  />
                </div>
              ) : null}
              <div className="space-y-2">
                <Label htmlFor="email">{t.auth.email}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder={t.auth.emailPlaceholder}
                  className="bg-white/5"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t.auth.password}</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  required
                  minLength={6}
                  placeholder={t.auth.passwordPlaceholder}
                  className="bg-white/5"
                />
              </div>
              <Button className="h-11 w-full" type="submit" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                {isRegister ? t.common.createAccount : t.common.login}
              </Button>
            </form>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isRegister ? t.auth.alreadyHaveAccount : t.auth.newToApp}{" "}
              <Link
                href={isRegister ? "/login" : "/register"}
                className="font-medium text-primary hover:text-primary/80"
              >
                {isRegister ? t.common.login : t.common.register}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
