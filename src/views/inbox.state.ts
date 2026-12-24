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
