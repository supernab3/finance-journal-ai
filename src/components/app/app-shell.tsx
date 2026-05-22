"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Bell, Bot, LogOut, Plus, ReceiptText, Search, Settings, WalletCards } from "lucide-react";
import { signOutAction } from "@/app/(app)/settings/actions";
import { BrandMark } from "@/components/brand-mark";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/components/i18n-provider";
import { appNavItems, mobileNavItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

type AppShellProps = {
  children: React.ReactNode;
  userEmail?: string | null;
};

export function AppShell({ children, userEmail }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const initials = (userEmail?.[0] ?? "U").toUpperCase();
  const searchQuery = searchParams.get("q") ?? "";
  const desktopLabels: Record<string, string> = {
    "/dashboard": t.nav.dashboard,
    "/transactions": t.nav.transactions,
    "/budgets": t.nav.budgets,
    "/reports": t.nav.reports,
    "/ai": t.nav.ai,
    "/settings": t.nav.settings,
  };
  const mobileLabels: Record<string, string> = {
    "/dashboard": t.nav.home,
    "/transactions": t.nav.journal,
    "/budgets": t.nav.budgets,
    "/reports": t.nav.reports,
    "/ai": t.nav.ai,
  };
  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("q") ?? "").trim();
    const nextParams = pathname.startsWith("/transactions")
      ? new URLSearchParams(searchParams.toString())
      : new URLSearchParams();

    if (query) {
      nextParams.set("q", query);
    } else {
      nextParams.delete("q");
    }

    const queryString = nextParams.toString();
    router.push(`/transactions${queryString ? `?${queryString}` : ""}`);
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-white/10 bg-sidebar/80 px-4 py-5 backdrop-blur-xl lg:block">
        <BrandMark tagline={t.brand.tagline} />
        <nav className="mt-8 space-y-1" aria-label={t.shell.workspaceLabel}>
          {appNavItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground",
                  active && "bg-primary/12 text-primary",
                )}
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                {desktopLabels[item.href] ?? item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-5 left-4 right-4 rounded-lg border border-primary/20 bg-primary/10 p-4">
          <p className="text-sm font-medium text-primary">{t.shell.aiCoachTitle}</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {t.shell.aiCoachDescription}
          </p>
          <Button asChild size="sm" className="mt-4 w-full">
            <Link href="/ai">{t.shell.openAssistant}</Link>
          </Button>
        </div>
      </aside>

      <div className="min-w-0 pb-24 lg:pb-0">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-background/70 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="lg:hidden">
              <BrandMark compact tagline={t.brand.tagline} />
            </div>
            <form
              className="hidden w-full max-w-xs items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-muted-foreground transition-all focus-within:border-primary/35 focus-within:bg-white/[0.07] focus-within:ring-3 focus-within:ring-primary/15 sm:flex"
              onSubmit={handleSearchSubmit}
              role="search"
            >
              <button
                type="submit"
                className="-ml-1 rounded-md p-1 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                aria-label={t.shell.searchLabel}
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
              <input
                key={searchQuery}
                type="search"
                name="q"
                defaultValue={searchQuery}
                placeholder={t.shell.searchPrompt}
                aria-label={t.shell.searchLabel}
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </form>
            <div className="ml-auto flex items-center gap-2">
              <LanguageSwitcher className="hidden sm:block" />
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link href="/transactions/new">
                  <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
                  {t.common.addTransaction}
                </Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="relative border-white/10 bg-white/5 hover:border-primary/25 hover:bg-primary/10"
                  >
                    <Bell className="h-4 w-4" aria-hidden="true" />
                    <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
                    <span className="sr-only">{t.shell.notifications}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-80 border border-primary/15 bg-[#071113]/95 p-2 text-foreground shadow-2xl shadow-primary/10 backdrop-blur-xl"
                >
                  <DropdownMenuLabel className="px-3 py-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {t.shell.notificationCenter}
                  </DropdownMenuLabel>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <p className="text-sm font-medium">{t.shell.notificationEmptyTitle}</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {t.shell.notificationEmptyDescription}
                    </p>
                  </div>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem
                    asChild
                    className="min-h-10 cursor-pointer rounded-lg px-3 py-2 focus:bg-primary/10 focus:text-primary"
                  >
                    <Link href="/reports">
                      <WalletCards className="h-4 w-4" aria-hidden="true" />
                      {t.nav.reports}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    asChild
                    className="min-h-10 cursor-pointer rounded-lg px-3 py-2 focus:bg-primary/10 focus:text-primary"
                  >
                    <Link href="/ai">
                      <Bot className="h-4 w-4" aria-hidden="true" />
                      {t.shell.openAssistant}
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="rounded-full outline-none transition-transform hover:scale-[1.03] focus-visible:ring-3 focus-visible:ring-primary/30"
                    aria-label={t.shell.accountMenu}
                  >
                    <Avatar className="h-9 w-9 border border-white/10 shadow-lg shadow-primary/10">
                      <AvatarFallback className="bg-primary/15 text-sm text-primary">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="sr-only">{t.shell.accountMenu}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-72 border border-primary/15 bg-[#071113]/95 p-2 text-foreground shadow-2xl shadow-primary/10 backdrop-blur-xl"
                >
                  <DropdownMenuLabel className="px-3 py-2">
                    <span className="block text-xs text-muted-foreground">{t.common.signedInAs}</span>
                    <span className="mt-1 block truncate text-sm font-medium text-foreground">
                      {userEmail ?? "User"}
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem
                    asChild
                    className="min-h-10 cursor-pointer rounded-lg px-3 py-2 focus:bg-primary/10 focus:text-primary"
                  >
                    <Link href="/settings">
                      <Settings className="h-4 w-4" aria-hidden="true" />
                      {t.nav.settings}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    asChild
                    className="min-h-10 cursor-pointer rounded-lg px-3 py-2 focus:bg-primary/10 focus:text-primary"
                  >
                    <Link href="/transactions">
                      <ReceiptText className="h-4 w-4" aria-hidden="true" />
                      {t.nav.transactions}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <form action={signOutAction}>
                    <DropdownMenuItem
                      asChild
                      variant="destructive"
                      className="min-h-10 cursor-pointer rounded-lg px-3 py-2 focus:bg-destructive/10"
                    >
                      <button type="submit" className="w-full">
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        {t.settings.signOut}
                      </button>
                    </DropdownMenuItem>
                  </form>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>

      <nav
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-background/90 px-2 pt-2 backdrop-blur-xl lg:hidden"
        aria-label={t.shell.mobileLabel}
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
          {mobileNavItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[0.7rem] text-muted-foreground",
                  active && "bg-primary/12 text-primary",
                )}
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                <span>{mobileLabels[item.href] ?? item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <Separator className="hidden" />
    </div>
  );
}
