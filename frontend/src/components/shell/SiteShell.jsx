"use client";

import { Analytics } from "@vercel/analytics/react";
import { DoorTransition, Nav, SmoothScroll } from "@/components/shell/Chrome";
import StudioCursor from "@/components/shell/StudioCursor";
import { AnalyticsTracker } from "@/lib/analytics";

export default function SiteShell({ children }) {
  return (
    <div className="grain route-shell min-h-screen bg-page text-ink">
      <AnalyticsTracker />
      <SmoothScroll />
      <StudioCursor />
      <DoorTransition />
      <Nav />
      {children}
      <Analytics />
    </div>
  );
}
