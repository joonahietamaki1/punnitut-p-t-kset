import { DecisionItem } from "@/components/DecisionItem";
import type { Decision } from "@/lib/decisions";

type Props = {
  decisions: Decision[];
  emptyText: string;
  onDelete: (id: string) => void;
};

export function DecisionList({ decisions, emptyText, onDelete }: Props) {
  if (decisions.length === 0) {
    return (
      <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        {emptyText}
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {decisions.map((decision) => (
        <DecisionItem key={decision.id} decision={decision} onDelete={onDelete} />
      ))}
    </ul>
  );
}
