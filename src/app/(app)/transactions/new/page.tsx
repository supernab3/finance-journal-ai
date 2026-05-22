import { PageHeader } from "@/components/page-header";
import { TransactionForm } from "@/components/transactions/transaction-form";
import { createTransactionAction } from "@/app/(app)/transactions/actions";
import { getDictionary } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

export default async function NewTransactionPage() {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.transactions.journalEntry}
        title={t.common.addTransaction}
        description={t.transactions.newDescription}
      />
      <TransactionForm action={createTransactionAction} />
    </div>
  );
}
