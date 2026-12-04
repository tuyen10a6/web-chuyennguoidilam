import type { ReactNode } from "react";
import type { ICON_PATHS } from "@/data/icons";

export type IconName = keyof typeof ICON_PATHS;

export type PageKey = "home" | "ai" | "vibe" | "video";

export type NavKey = "ai" | "vibe" | "video" | "qua";

export type ContactKind = "zalo" | "messenger" | "page";

export type ThemeClass = "t-home" | "t-ai" | "t-vibe" | "t-video";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  og: string;
  theme: ThemeClass;
  nav: NavKey | null;
};

export type NavItem = {
  key: NavKey;
  href: string;
  label: string;
};

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

export type ComposerOption = {
  value: string;
  label: string;
};

export type QuizPathKey = "ai" | "vibe" | "video";

export type QuizPath = {
  title: string;
  text: string;
  href: string;
  cls: string;
};
