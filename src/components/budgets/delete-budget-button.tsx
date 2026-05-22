import { deleteBudgetAction } from "@/app/(app)/budgets/actions";
import { PendingDeleteButton } from "@/components/pending-delete-button";

export function DeleteBudgetButton({ id, label }: { id: string; label: string }) {
  return (
    <form action={deleteBudgetAction.bind(null, id)}>
      <PendingDeleteButton label={label} />
    </form>
  );
}
