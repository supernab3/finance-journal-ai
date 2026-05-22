import Link from "next/link";
import { Edit3, Plus, ReceiptText, Search } from "lucide-react";
import { DeleteTransactionButton } from "@/components/transactions/delete-transaction-button";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DEFAULT_CURRENCY, transactionCategories } from "@/lib/constants";
import { requireUser } from "@/lib/auth";
import { fetchTransactions } from "@/lib/data";
import { currentMonthValue, formatCurrency, formatDate, getMonthRange } from "@/lib/finance";
import {
  getDictionary,
  translateCategory,
  translatePaymentMethod,
  translateTransactionType,
} from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";
import type { TransactionType } from "@/lib/types";

type TransactionsPageProps = {
  searchParams: Promise<{
    month?: string;
    type?: TransactionType | "all";
    category?: string;
    q?: string;
  }>;
};

function normalizeSearchValue(value: string) {
  return value.toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

export default async function TransactionsPage({ searchParams }: TransactionsPageProps) {
  const params = await searchParams;
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { supabase, user } = await requireUser();
  const month = params.month || currentMonthValue();
  const { label } = getMonthRange(month, locale);
  const query = (params.q ?? "").trim();
  const normalizedQuery = normalizeSearchValue(query);
  const allTransactions = await fetchTransactions(supabase, user.id, {
    month,
    type: params.type || "all",
    category: params.category || "all",
  });
  const transactions = normalizedQuery
    ? allTransactions.filter((transaction) => {
        const searchableText = [
          transaction.transaction_date,
          formatDate(transaction.transaction_date, locale),
          transaction.type,
          translateTransactionType(t, transaction.type),
          transaction.category,
          translateCategory(t, transaction.category),
          transaction.note ?? "",
          transaction.payment_method ?? "",
          translatePaymentMethod(t, transaction.payment_method),
          String(transaction.amount),
          formatCurrency(transaction.amount, DEFAULT_CURRENCY),
        ].join(" ");

        return normalizeSearchValue(searchableText).includes(normalizedQuery);
      })
    : allTransactions;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={label}
        title={t.transactions.title}
        description={t.transactions.description}
        action={
          <Button asChild>
            <Link href="/transactions/new">
              <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
              {t.common.addTransaction}
            </Link>
          </Button>
        }
      />

      <Card className="soft-panel">
        <CardContent className="p-4">
          <form className="grid gap-3 md:grid-cols-[1.25fr_1fr_1fr_1fr_auto]" action="/transactions">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                name="q"
                defaultValue={query}
                placeholder={t.transactions.searchPlaceholder}
                aria-label={t.transactions.searchLabel}
                className="h-10 bg-white/5 pl-9"
              />
            </div>
            <input
              type="month"
              name="month"
              defaultValue={month}
              className="h-10 rounded-md border border-input bg-white/5 px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Select name="type" defaultValue={params.type || "all"}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectItem value="all">{t.transactions.allTypes}</SelectItem>
                <SelectItem value="income">{t.transactions.typeIncome}</SelectItem>
                <SelectItem value="expense">{t.transactions.typeExpense}</SelectItem>
              </SelectContent>
            </Select>
            <Select name="category" defaultValue={params.category || "all"}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectItem value="all">{t.transactions.allCategories}</SelectItem>
                {transactionCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {translateCategory(t, category)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit" variant="outline" className="border-white/10 bg-white/5">
              {t.common.apply}
            </Button>
          </form>
        </CardContent>
      </Card>

      {transactions.length ? (
        <Card className="soft-panel overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead>{t.transactions.date}</TableHead>
                <TableHead>{t.transactions.category}</TableHead>
                <TableHead className="hidden md:table-cell">{t.transactions.note}</TableHead>
                <TableHead className="hidden sm:table-cell">{t.transactions.method}</TableHead>
                <TableHead className="text-right">{t.transactions.amount}</TableHead>
                <TableHead className="w-24 text-right">{t.transactions.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id} className="border-white/10">
                  <TableCell className="text-muted-foreground">
                    {formatDate(transaction.transaction_date, locale)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">{translateCategory(t, transaction.category)}</span>
                      <Badge
                        variant={transaction.type === "income" ? "default" : "secondary"}
                        className="w-fit"
                      >
                        {translateTransactionType(t, transaction.type)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="hidden max-w-xs text-muted-foreground md:table-cell">
                    {transaction.note || t.common.noNote}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {translatePaymentMethod(t, transaction.payment_method)}
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    <span
                      className={
                        transaction.type === "income" ? "text-emerald-300" : "text-orange-300"
                      }
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount, DEFAULT_CURRENCY)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button asChild variant="ghost" size="icon">
                        <Link href={`/transactions/${transaction.id}/edit`}>
                          <Edit3 className="h-4 w-4" aria-hidden="true" />
                          <span className="sr-only">{t.transactions.editTransaction}</span>
                        </Link>
                      </Button>
                      <DeleteTransactionButton id={transaction.id} label={t.transactions.deleteTransaction} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      ) : (
        <EmptyState
          icon={ReceiptText}
          title={t.transactions.noTransactionsTitle}
          description={t.transactions.noTransactionsDescription}
          action={
            <Button asChild>
              <Link href="/transactions/new">{t.common.addTransaction}</Link>
            </Button>
          }
        />
      )}
    </div>
  );
}
