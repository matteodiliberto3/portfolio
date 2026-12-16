"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { initPostHog, isPostHogConfigured } from "@/lib/analytics";

export function PostHogProvider({ children }: { children: ReactNode }) {
  const configured = isPostHogConfigured();

  useEffect(() => {
    if (configured) {
      initPostHog();
    }
  }, [configured]);

  if (!configured) {
    return <>{children}</>;
  }

  return <PHProvider client={posthog}>{children}</PHProvider>;
}
