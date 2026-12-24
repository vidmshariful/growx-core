import { useEffect, useRef } from "react";
import { film as words } from "@/content/widgets/home";
import type { Popup } from "@/views/home.state";
import { Icon } from "./Icon";
import { SiteLink } from "./SiteLink";
import "@/styles/film.css";

/** The play button on a picture. A click anywhere on the picture counts, the button is there for the keyboard. */
export function FilmButton({ open }: { open: () => void }) {
  return (
    <div className="flm-b" onClick={open}>
      <button type="button" aria-haspopup="dialog">
        <span className="flm-p">
          <Icon name="play-f" />
        </span>
        <span>
          <b>{words.play}</b>
          <small>{words.note}</small>
        </span>
      </button>
    </div>
  );
}

/** The film over the page, with the next step under it. Nothing loads before it opens, and closing it stops the sound. */
export function FilmModal({ popup }: { popup: Popup }) {
  const box = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const pressed = useRef<EventTarget>(null);
  const { isOpen, close } = popup;
  useEffect(() => {
    if (!isOpen) return;
    box.current?.showModal();
    // Still part of the click, so Safari lets it play with sound. If a browser says no, the controls are there.
    video.current?.play().catch(() => {});
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <dialog
      ref={box}
      className="flm"
      aria-label={words.label}
      onClose={close}
      // Around the film closes it. The press has to start there too, or letting go of the time bar outside would count.
      onPointerDown={(event) => (pressed.current = event.target)}
      onClick={(event) => {
        if (event.target === box.current && pressed.current === box.current) close();
      }}
    >
      <button type="button" className="flm-x" aria-label={words.close} onClick={close}>
        <Icon name="x-b" />
      </button>
      <div className="flm-s">
        <video src={words.src} poster={words.poster} ref={video} controls playsInline>
          <track kind="captions" src={words.captions} srcLang="en" label="English" />
        </video>
        <div className="flm-n">
          <p>
            <b>{words.title}</b>
            <span>{words.text}</span>
          </p>
          <SiteLink to="demo" className="btn b1">
            {words.button}
          </SiteLink>
        </div>
      </div>
    </dialog>
  );
}
