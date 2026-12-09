import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatDate, type Decision } from "@/lib/decisions";

type Props = {
  decision: Decision;
  onDelete: (id: string) => void;
};

export function DecisionItem({ decision, onDelete }: Props) {
  return (
    <li className="rounded-xl border bg-card p-4 sm:p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-snug break-words">{decision.title}</h3>
          <time dateTime={decision.date} className="text-sm text-muted-foreground">
            {formatDate(decision.date)}
          </time>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="shrink-0 text-muted-foreground hover:text-destructive"
          aria-label={`Poista päätös: ${decision.title}`}
          onClick={() => onDelete(decision.id)}
        >
          <Trash2 aria-hidden />
          Poista
        </Button>
      </div>

      {decision.chosen && (
        <p className="mt-3 break-words">
          <span className="text-sm text-muted-foreground">Valinta: </span>
          <span className="font-medium text-primary">{decision.chosen}</span>
        </p>
      )}
      {decision.reason && (
        <p className="mt-2 text-sm leading-relaxed break-words whitespace-pre-line">
          {decision.reason}
        </p>
      )}
    </li>
  );
}
