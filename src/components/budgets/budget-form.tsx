"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/components/i18n-provider";
import { expenseCategories } from "@/lib/constants";
import { currentMonthValue } from "@/lib/finance";
import { translateCategory } from "@/lib/i18n";
import { initialActionState, type ActionState } from "@/lib/validation";

type BudgetFormProps = {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  month?: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useTranslation();

  return (
    <Button type="submit" className="h-10" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {t.budgets.saveBudget}
    </Button>
  );
}

export function BudgetForm({ action, month = currentMonthValue() }: BudgetFormProps) {
  const [state, formAction] = useActionState(action, initialActionState);
  const { t } = useTranslation();

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-[1fr_1fr_1fr_auto]">
      <div className="space-y-2">
        <Label htmlFor="category">{t.budgets.category}</Label>
        <Select name="category" defaultValue="Food">
          <SelectTrigger id="category" className="h-10 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            {expenseCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {translateCategory(t, category)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="month">{t.budgets.month}</Label>
        <Input id="month" name="month" type="month" defaultValue={month} className="bg-white/5" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="monthly_limit">{t.budgets.limit}</Label>
        <Input
          id="monthly_limit"
          name="monthly_limit"
          type="number"
          min="0.01"
          step="0.01"
          inputMode="decimal"
          required
          placeholder="Rp5.000.000"
          className="bg-white/5"
        />
      </div>
      <div className="flex items-end">
        <SubmitButton />
      </div>
      {state.message ? (
        <Alert
          className="sm:col-span-4"
          variant={state.ok ? "default" : "destructive"}
        >
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      ) : null}
    </form>
  );
}
