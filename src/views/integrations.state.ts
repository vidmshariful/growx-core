import { useState, type ChangeEvent } from "react";
import { appIndex } from "@/content/widgets/integrations";
import { shown } from "@/lib/ui";
import { count } from "@/lib/words";

const ALL = 0;

/** Search the apps, or show one group. */
export function useApps() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(ALL);
  const text = query.trim().toLowerCase();
  const found = appIndex.map(
    ([name, inGroup]) => name.includes(text) && (group === ALL || group === inGroup),
  );
  const total = found.filter(Boolean).length;
  return {
    query,
    search: (event: ChangeEvent<HTMLInputElement>) => {
      setQuery(event.target.value);
      setGroup(ALL);
    },
    isGroup: (i: number) => group === i,
    pickGroup: (i: number) => () => setGroup(i),
    show: (i: number) => shown(found[i]),
    count: count(total, "app"),
    emptyClass: shown(!total),
  };
}
