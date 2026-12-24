import { useState } from "react";
import { signature as words } from "@/content/widgets/pipeline";

export function useSignature() {
  const [signed, set] = useState(false);
  return {
    className: signed ? "go" : "",
    after: signed ? "" : "hid",
    button: signed ? words.signed : words.sign,
    flip: () => set((now) => !now),
  };
}
