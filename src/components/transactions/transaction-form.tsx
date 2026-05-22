"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/components/i18n-provider";
import { paymentMethods, transactionCategories } from "@/lib/constants";
import {
  translateCategory,
  translatePaymentMethod,
  translateTransactionType,
} from "@/lib/i18n";
import type { Transaction } from "@/lib/types";
import { initialActionState, type ActionState } from "@/lib/validation";
import { todayInJakarta } from "@/lib/finance";

type TransactionFormProps = {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  transaction?: Transaction;
};

function SubmitButton({ editing }: { editing: boolean }) {
  const { pending } = useFormStatus();
  const { t } = useTranslation();

  return (
    <Button type="submit" className="h-11 w-full sm:w-auto" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {editing ? t.transactions.saveTransaction : t.transactions.addTransaction}
    </Button>
  );
}

function FieldError({ message }: { message?: string[] }) {
  if (!message?.length) {
    return null;
  }

  return <p className="text-xs text-destructive">{message[0]}</p>;
}

export function TransactionForm({ action, transaction }: TransactionFormProps) {
  const [state, formAction] = useActionState(action, initialActionState);
  const { t } = useTranslation();
  const editing = Boolean(transaction);

  return (
    <Card className="soft-panel">
      <CardContent className="p-5 sm:p-6">
        {state.message ? (
          <Alert variant="destructive" className="mb-5">
            <AlertTitle>{t.transactions.couldNotSaveTitle}</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        ) : null}
        <form action={formAction} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="type">{t.transactions.formType}</Label>
              <Select name="type" defaultValue={transaction?.type ?? "expense"}>
                <SelectTrigger id="type" className="h-10 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="expense">{translateTransactionType(t, "expense")}</SelectItem>
                  <SelectItem value="income">{translateTransactionType(t, "income")}</SelectItem>
                </SelectContent>
              </Select>
              <FieldError message={state.fieldErrors?.type} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">{t.transactions.formAmount}</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                inputMode="decimal"
                required
                defaultValue={transaction?.amount ?? ""}
                placeholder="Rp50.000"
                className="bg-white/5"
              />
              <FieldError message={state.fieldErrors?.amount} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="category">{t.transactions.formCategory}</Label>
              <Select name="category" defaultValue={transaction?.category ?? "Food"}>
                <SelectTrigger id="category" className="h-10 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper">
                  {transactionCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {translateCategory(t, category)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError message={state.fieldErrors?.category} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transaction_date">{t.transactions.formDate}</Label>
              <Input
                id="transaction_date"
                name="transaction_date"
                type="date"
                required
                defaultValue={transaction?.transaction_date ?? todayInJakarta()}
                className="bg-white/5"
              />
              <FieldError message={state.fieldErrors?.transaction_date} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="payment_method">{t.transactions.paymentMethod}</Label>
            <Select name="payment_method" defaultValue={transaction?.payment_method ?? "Debit card"}>
              <SelectTrigger id="payment_method" className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {paymentMethods.map((method) => (
                  <SelectItem key={method} value={method}>
                    {translatePaymentMethod(t, method)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError message={state.fieldErrors?.payment_method} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="note">{t.transactions.note}</Label>
            <Textarea
              id="note"
              name="note"
              rows={4}
              defaultValue={transaction?.note ?? ""}
              placeholder={t.transactions.notePlaceholder}
              className="bg-white/5"
            />
            <FieldError message={state.fieldErrors?.note} />
          </div>

          <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" className="border-white/10 bg-white/5" asChild>
              <a href="/transactions">{t.common.cancel}</a>
            </Button>
            <SubmitButton editing={editing} />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
