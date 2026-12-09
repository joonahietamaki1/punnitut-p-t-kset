import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { parseOptions, todayIso, type Decision } from "@/lib/decisions";

type Props = {
  onAdd: (decision: Decision) => void;
};

export function DecisionForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [optionsText, setOptionsText] = useState("");
  const [chosen, setChosen] = useState("");
  const [reason, setReason] = useState("");
  const [date, setDate] = useState("");

  // Today's date is only known in the browser, so set it after the page loads.
  useEffect(() => {
    setDate(todayIso());
  }, []);

  const options = parseOptions(optionsText);
  const chosenOption = options.includes(chosen) ? chosen : "";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (trimmedTitle === "") return;

    onAdd({
      id: crypto.randomUUID(),
      title: trimmedTitle,
      options,
      chosen: chosenOption,
      reason: reason.trim(),
      date: date || todayIso(),
      createdAt: Date.now(),
    });

    setTitle("");
    setOptionsText("");
    setChosen("");
    setReason("");
    setDate(todayIso());
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-4 sm:p-6">
      <h2 className="font-display text-xl">Uusi päätös</h2>

      <div className="space-y-1.5">
        <Label htmlFor="title">Otsikko *</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Esim. Uusi työpaikka"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="options">Vaihtoehdot</Label>
        <Textarea
          id="options"
          value={optionsText}
          onChange={(e) => setOptionsText(e.target.value)}
          placeholder="Yksi vaihtoehto per rivi"
          rows={3}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="chosen">Valittu vaihtoehto</Label>
        <select
          id="chosen"
          value={chosenOption}
          onChange={(e) => setChosen(e.target.value)}
          disabled={options.length === 0}
          className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-base shadow-xs outline-hidden focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        >
          <option value="">
            {options.length === 0 ? "Lisää ensin vaihtoehdot" : "Valitse vaihtoehto"}
          </option>
          {options.map((option, index) => (
            <option key={`${index}-${option}`} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="reason">Perustelu</Label>
        <Textarea
          id="reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Miksi päädyit tähän?"
          rows={3}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="date">Päivämäärä</Label>
        <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <Button type="submit" className="w-full">
        Tallenna päätös
      </Button>
    </form>
  );
}
