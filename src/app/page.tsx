import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/finance";
import { getDictionary, interpolate } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

const featureIcons = [BarChart3, Target, Bot];

export default async function LandingPage() {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <BrandMark tagline={t.brand.tagline} />
        <nav className="hidden items-center gap-2 md:flex" aria-label={t.landing.primaryNavLabel}>
          <LanguageSwitcher />
          <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
            <Link href="/login">{t.landing.login}</Link>
          </Button>
          <Button asChild>
            <Link href="/register">{t.landing.startFree}</Link>
          </Button>
        </nav>
        <Button asChild size="sm" className="md:hidden">
          <Link href="/login">{t.landing.openApp}</Link>
        </Button>
      </header>

      <section className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center gap-10 px-4 pb-14 pt-6 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <div className="max-w-3xl">
          <Badge className="mb-5 border-primary/20 bg-primary/10 text-primary hover:bg-primary/10">
            <Sparkles className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
            {t.landing.badge}
          </Badge>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] text-foreground sm:text-6xl">
            {t.landing.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            {t.landing.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12">
              <Link href="/register">
                {t.common.createAccount}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-white/15 bg-white/5">
              <Link href="/login">{t.landing.alreadyHaveAccount}</Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            {t.landing.trustItems.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-primary/20 blur-3xl" />
          <Card className="glass-card overflow-hidden rounded-[1.75rem]">
            <CardContent className="p-4 sm:p-6">
              <div className="rounded-[1.25rem] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">{t.landing.currentBalance}</p>
                    <p className="mt-2 text-3xl font-semibold">{formatCurrency(18420000)}</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>
                <Separator className="my-5 bg-white/10" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-white/10 bg-white/[0.05] p-3">
                    <p className="text-xs text-muted-foreground">{t.landing.income}</p>
                    <p className="mt-2 text-lg font-semibold text-emerald-300">
                      {formatCurrency(7200000)}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.05] p-3">
                    <p className="text-xs text-muted-foreground">{t.landing.expense}</p>
                    <p className="mt-2 text-lg font-semibold text-orange-300">
                      {formatCurrency(3840000)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 rounded-lg border border-primary/20 bg-primary/10 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                    {t.landing.geminiInsight}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-foreground">
                    {interpolate(t.landing.sampleInsight, {
                      daily: formatCurrency(50000),
                      balance: formatCurrency(740000),
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 pb-16 sm:px-6 md:grid-cols-3 lg:px-8">
        {t.landing.features.map((feature, index) => {
          const FeatureIcon = featureIcons[index] ?? BarChart3;

          return (
          <Card key={feature.title} className="soft-panel">
            <CardContent className="p-6">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <FeatureIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-base font-semibold">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
          );
        })}
      </section>

      <footer className="border-t border-white/10 px-4 py-6 text-center text-xs text-muted-foreground">
        <LockKeyhole className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
        {t.landing.footer}
      </footer>
    </main>
  );
}
