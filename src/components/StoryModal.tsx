import { useEffect, useRef } from "react";
import { storyModal as words } from "@/content/widgets/home";
import type { Popup } from "@/views/home.state";

/** The customer story, over the page. The browser keeps the keyboard inside it until it is closed. */
export function StoryModal({ story }: { story: Popup }) {
  const box = useRef<HTMLDialogElement>(null);
  const { isOpen } = story;
  useEffect(() => {
    if (isOpen) box.current?.showModal();
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <dialog ref={box} aria-label={words.label} onClose={story.close}>
      <video
        src={`/video/${words.video}.mp4`}
        poster={`/video/${words.video}.webp`}
        controls
        playsInline
        autoPlay={!story.still}
      />
      <button type="button" className="btn b2 bs" onClick={story.close}>
        {words.close}
      </button>
    </dialog>
  );
}
