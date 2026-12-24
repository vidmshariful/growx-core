import { useState } from "react";

/** Show one kind of message in the thread, or all of them. */
export function useChannels() {
  const [on, set] = useState("all");
  return {
    is: (channel: string) => on === channel,
    pick: (channel: string) => () => set(channel),
    dim: (channel: string) => (on === "all" || on === channel ? "" : "dim"),
  };
}

/** A comment is answered under the post, in private, or both. */
export function useAnswer(hasPrivate: boolean) {
  const [inPublic, setPublic] = useState(false);
  const [inPrivate, setPrivate] = useState(false);
  return {
    inPublic,
    inPrivate,
    done: hasPrivate ? inPrivate : inPublic,
    goPublic: () => setPublic(true),
    goPrivate: () => setPrivate(true),
    reset: () => {
      setPublic(false);
      setPrivate(false);
    },
  };
}
