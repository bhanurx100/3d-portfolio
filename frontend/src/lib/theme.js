"use client";

import { useSyncExternalStore } from "react";

import { THEME_KEY as KEY } from "./themeScript";

const read = () => (typeof document === "undefined" ? "light" : document.documentElement.dataset.theme === "dark" ? "dark" : "light");

const subscribe = (cb) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};

export function useTheme() {
  return useSyncExternalStore(subscribe, read, () => "light");
}

export function setTheme(next) {
  const root = document.documentElement;
  root.classList.add("theme-anim");
  root.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  window.setTimeout(() => root.classList.remove("theme-anim"), 600);
}
