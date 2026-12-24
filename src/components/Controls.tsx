import { useNavigate } from "@tanstack/react-router";
import {
  createElement,
  useId,
  type ChangeEvent,
  type ComponentType,
  type FormEvent,
  type Ref,
} from "react";
import { routes } from "@/content/routes";
import type { Player } from "@/lib/behaviour";
import { rememberEmail } from "@/lib/email";
import { css } from "@/lib/ui";
import { Icon } from "./Icon";

/** Play and pause for anything that moves by itself. */
export function PlayToggle(props: {
  player: Player;
  play: string;
  pause: string;
  className?: string;
}) {
  const { playing, toggle } = props.player;
  return (
    <button
      type="button"
      className={props.className}
      aria-label={playing ? props.pause : props.play}
      onClick={toggle}
    >
      <span>
        <Icon name={playing ? "pause" : "play-f"} />
      </span>
    </button>
  );
}

/** A slider with its label and its value. */
export function Range(props: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  shown: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const filled = ((props.value - props.min) / (props.max - props.min)) * 100;
  return (
    <label className="rg">
      <span>
        {props.label}
        <output>{props.shown}</output>
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        aria-valuetext={props.shown}
        onChange={props.onChange}
        style={css({ "--p": filled.toFixed(1) + "%" })}
      />
    </label>
  );
}

/** A silent clip. It downloads nothing but its poster until it is about to play. */
export function Clip({ name, videoRef }: { name: string; videoRef: Ref<HTMLVideoElement> }) {
  return (
    <video
      ref={videoRef}
      src={`/video/${name}.mp4`}
      poster={`/video/${name}.webp`}
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
    />
  );
}

/** The email field with the "Book a demo" button. The email is waiting on the booking page. */
export function MailForm({ placeholder, button }: { placeholder: string; button: string }) {
  const id = useId();
  const go = useNavigate();
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
    rememberEmail(field.value.trim());
    void go({ to: routes.demo });
  };
  return (
    <form className="mailform" onSubmit={send} noValidate>
      <label className="sr" htmlFor={id}>
        {placeholder}
      </label>
      <input id={id} name="email" type="email" placeholder={placeholder} autoComplete="email" />
      <button type="submit" className="btn b1">
        {button}
      </button>
    </form>
  );
}

/** Draws whichever app picture the content asks for. */
export function Shown({ screen }: { screen: ComponentType }) {
  return createElement(screen);
}
