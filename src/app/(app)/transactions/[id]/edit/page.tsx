import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { TransactionForm } from "@/components/transactions/transaction-form";
import { updateTransactionAction } from "@/app/(app)/transactions/actions";
import { requireUser } from "@/lib/auth";
import { fetchTransactionById } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

type EditTransactionPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditTransactionPage({ params }: EditTransactionPageProps) {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { id } = await params;
  const { supabase, user } = await requireUser();
  const transaction = await fetchTransactionById(supabase, user.id, id);

  if (!transaction) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.transactions.journalEntry}
        title={t.transactions.editTransaction}
        description={t.transactions.editDescription}
      />
      <TransactionForm
        action={updateTransactionAction.bind(null, transaction.id)}
        transaction={transaction}
      />
    </div>
  );
}
