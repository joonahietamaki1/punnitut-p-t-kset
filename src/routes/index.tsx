import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { DecisionForm } from "@/components/DecisionForm";
import { DecisionList } from "@/components/DecisionList";
import { SearchField } from "@/components/SearchField";
import {
  filterByTitle,
  loadDecisions,
  saveDecisions,
  sortNewestFirst,
  type Decision,
} from "@/lib/decisions";

const TITLE = "Päätöspäiväkirja";
const DESCRIPTION = "Kirjaa päätöksesi, vaihtoehdot ja perustelut. Tiedot tallentuvat selaimeesi.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [query, setQuery] = useState("");

  // Saved decisions live in the browser, so read them after the page loads.
  useEffect(() => {
    setDecisions(loadDecisions());
  }, []);

  function update(next: Decision[]) {
    setDecisions(next);
    saveDecisions(next);
  }

  function handleDelete(id: string) {
    if (!window.confirm("Poistetaanko päätös?")) return;
    update(decisions.filter((d) => d.id !== id));
  }

  const visible = sortNewestFirst(filterByTitle(decisions, query));
  const emptyText =
    decisions.length === 0
      ? "Ei vielä päätöksiä. Lisää ensimmäinen lomakkeella."
      : "Haulla ei löytynyt päätöksiä.";

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl">Päätöspäiväkirja</h1>
        <p className="mt-2 text-muted-foreground">
          Kirjaa ylös, mitä päätit ja miksi.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:items-start">
        <DecisionForm onAdd={(decision) => update([...decisions, decision])} />

        <section className="space-y-4" aria-label="Tallennetut päätökset">
          <h2 className="font-display text-xl">Tallennetut päätökset</h2>
          <SearchField value={query} onChange={setQuery} />
          <DecisionList decisions={visible} emptyText={emptyText} onDelete={handleDelete} />
        </section>
      </div>
    </main>
  );
}
