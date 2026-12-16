"use client";

import { track as trackVercel } from "@vercel/analytics";
import posthog from "posthog-js";
import { useEffect, useRef } from "react";

export type AnalyticsPropertyValue = string | number | boolean | null | undefined;
export type AnalyticsProperties = Record<string, AnalyticsPropertyValue>;

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim() ?? "";
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "/ingest";
const POSTHOG_UI_HOST = "https://eu.posthog.com";

let posthogInitialized = false;

export function isPostHogConfigured(): boolean {
  return Boolean(POSTHOG_KEY);
}

/**
 * Initializes PostHog in strict cookieless mode (`cookieless_mode: "always"`):
 * zero cookies, zero local/session storage, zero personal profiles, zero session recordings.
 */
export function initPostHog(): void {
  if (typeof window === "undefined" || !POSTHOG_KEY || posthogInitialized) return;
  posthogInitialized = true;

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    ui_host: POSTHOG_UI_HOST,
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    autocapture: true,
    capture_heatmaps: true,
    capture_dead_clicks: true,
    capture_pageview: "history_change",
    capture_pageleave: "if_capture_pageview",
    disable_session_recording: true,
    disable_surveys: true,
    disable_conversations: true,
    advanced_disable_feature_flags: true,
    mask_personal_data_properties: true,
    rewriteRequestPath: (url) => {
      if (
        url.pathname.startsWith("/ingest/") &&
        url.pathname.length > "/ingest/".length &&
        url.pathname.endsWith("/")
      ) {
        url.pathname = url.pathname.slice(0, -1);
      }
      return url;
    },
  });
}

function cleanProperties(
  properties?: AnalyticsProperties,
): Record<string, string | number | boolean | null> | undefined {
  if (!properties) return undefined;
  const cleaned: Record<string, string | number | boolean | null> = {};
  for (const [key, value] of Object.entries(properties)) {
    if (value !== undefined) {
      cleaned[key] = value;
    }
  }
  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

/** Dispatches funnel events cleanly to both PostHog (when configured) and Vercel Analytics. */
export function trackEvent(eventName: string, properties?: AnalyticsProperties): void {
  if (typeof window === "undefined") return;
  const payload = cleanProperties(properties);

  try {
    trackVercel(eventName, payload);
  } catch {
    // Ignore client blocker errors
  }

  if (!POSTHOG_KEY || !posthogInitialized) return;
  try {
    posthog.capture(eventName, payload);
  } catch {
    // Ignore client blocker errors
  }
}

/** Observes `[data-track-section]` descendants and emits a one-shot `section_view` per mount. */
export function useSectionTracking(page: string, locale: string) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-track-section]"));
    if (targets.length === 0) return;

    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = (entry.target as HTMLElement).dataset.trackSection;
          if (!section || seen.has(section)) continue;
          seen.add(section);
          trackEvent("section_view", { page, section, locale });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.35 },
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [page, locale]);

  return containerRef;
}
