"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Current `location.hash`, re-read on route changes and `hashchange` (Next has no hash hook). */
export function useHash() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  useEffect(() => {
    const read = () => setHash(window.location.hash);
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pathname]);
  return hash;
}
