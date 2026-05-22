"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/components/i18n-provider";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { formatCurrency } from "@/lib/finance";
import { interpolate } from "@/lib/i18n";
import type { Profile } from "@/lib/types";
import { initialActionState, type ActionState } from "@/lib/validation";

type ProfileFormProps = {
  profile: Profile;
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
};

function SaveButton() {
  const { pending } = useFormStatus();
  const { t } = useTranslation();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {t.settings.saveSettings}
    </Button>
  );
}

export function ProfileForm({ profile, action }: ProfileFormProps) {
  const [state, formAction] = useActionState(action, initialActionState);
  const { t } = useTranslation();

  return (
    <form action={formAction} className="space-y-5">
      {state.message ? (
        <Alert variant={state.ok ? "default" : "destructive"}>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="full_name">{t.settings.fullName}</Label>
          <Input
            id="full_name"
            name="full_name"
            defaultValue={profile.full_name ?? ""}
            placeholder={t.settings.fullNamePlaceholder}
            className="bg-white/5"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="currency">{t.settings.currency}</Label>
          <Input
            id="currency"
            name="currency"
            maxLength={3}
            readOnly
            value={DEFAULT_CURRENCY}
            placeholder="IDR"
            className="bg-white/5 uppercase"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="monthly_savings_goal">{t.settings.monthlySavingsGoal}</Label>
        <Input
          id="monthly_savings_goal"
          name="monthly_savings_goal"
          type="number"
          min="0"
          step="0.01"
          defaultValue={profile.monthly_savings_goal}
          placeholder="Rp5.000.000"
          className="bg-white/5"
        />
        <p className="text-xs text-muted-foreground">
          {interpolate(t.settings.currentTarget, {
            amount: formatCurrency(profile.monthly_savings_goal),
          })}
        </p>
      </div>
      <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.04] p-4">
        <div>
          <p className="text-sm font-medium">{t.settings.languagePreference}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {t.settings.languageDescription}
          </p>
        </div>
        <LanguageSwitcher showLabel className="max-w-xs" labelClassName="sr-only" />
      </div>
      <SaveButton />
    </form>
  );
}
