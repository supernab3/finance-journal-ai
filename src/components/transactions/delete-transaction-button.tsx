import { deleteTransactionAction } from "@/app/(app)/transactions/actions";
import { PendingDeleteButton } from "@/components/pending-delete-button";

type DeleteTransactionButtonProps = {
  id: string;
  label: string;
};

export function DeleteTransactionButton({ id, label }: DeleteTransactionButtonProps) {
  const action = deleteTransactionAction.bind(null, id);

  return (
    <form action={action}>
      <PendingDeleteButton label={label} />
    </form>
  );
}
