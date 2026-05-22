"use client";

import { Languages } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import {
  LANGUAGE_COOKIE,
  languages,
  type Locale,
} from "@/lib/i18n";
import { useTranslation } from "@/components/i18n-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  className?: string;
  labelClassName?: string;
  showLabel?: boolean;
};

export function LanguageSwitcher({
  className,
  labelClassName,
  showLabel = false,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { locale, t } = useTranslation();
  const selectedLanguage = languages.find((language) => language.code === locale);

  function handleChange(nextLocale: Locale) {
    document.cookie = `${LANGUAGE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    window.localStorage.setItem(LANGUAGE_COOKIE, nextLocale);
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className={cn("space-y-2", className)}>
      {showLabel ? (
        <Label className={labelClassName} htmlFor="language-switcher">
          {t.common.language}
        </Label>
      ) : (
        <span className="sr-only">{t.common.language}</span>
      )}
      <Select value={locale} onValueChange={(value) => handleChange(value as Locale)}>
        <SelectTrigger
          id="language-switcher"
          className={cn("h-10 min-w-28", isPending && "opacity-70")}
          aria-label={t.common.language}
        >
          <Languages className="h-4 w-4 text-primary" aria-hidden="true" />
          <SelectValue aria-label={selectedLanguage?.label}>
            {selectedLanguage?.shortLabel}
          </SelectValue>
        </SelectTrigger>
        <SelectContent position="popper" align="end">
          {languages.map((language) => (
            <SelectItem key={language.code} value={language.code}>
              {language.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
