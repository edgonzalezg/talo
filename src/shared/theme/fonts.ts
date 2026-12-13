import {
  Figtree,
  Hanken_Grotesk,
  IBM_Plex_Mono,
  Newsreader,
} from "next/font/google";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  preload: false,
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  preload: false,
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  preload: false,
});

/** Class names that expose every font family a theme can reference. */
export const fontVariables = [hanken, figtree, newsreader, plexMono]
  .map((font) => font.variable)
  .join(" ");
