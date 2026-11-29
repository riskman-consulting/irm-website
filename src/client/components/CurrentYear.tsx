"use client";

import { useSyncExternalStore } from "react";

import { siteConfig } from "@/shared/config/site";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getFallbackYear = () => siteConfig.copyrightYear;

/**
 * Current year for the copyright line.
 * The static HTML is built with `siteConfig.copyrightYear` (Next.js does not
 * allow reading the clock while pre-rendering); the browser then shows the
 * real current year, so the footer never goes stale.
 */
export function CurrentYear() {
  return <>{useSyncExternalStore(subscribe, getYear, getFallbackYear)}</>;
}
