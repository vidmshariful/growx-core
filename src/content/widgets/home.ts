import { site } from "@/content/site";

export const storyModal = { label: "Customer story", video: "v-dental", close: "Close" };

/** The main film, opened from the picture at the top of Home. A new cut only needs a new address here. */
export const film = {
  src: "https://files.leadconnectorhq.com/file/6b2d770d64d9377c05470435/growx-crm-main-film-v1-web.mp4",
  poster: "/video/film.webp",
  captions: "/video/film.vtt",
  play: "Watch the film",
  note: "1 minute, with sound",
  label: `The ${site.brand.name} film`,
  close: "Close the film",
  title: "Ready to hand over the second job?",
  text: "See how it would work in your business, in 30 minutes on video.",
  button: "Book a demo",
};
