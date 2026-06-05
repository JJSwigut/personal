// Build-time aggregation logic for the Reading page.
//
// Fetches every source in src/data/feeds.ts, normalizes entries, scores them by
// keyword relevance + recency + source weight, de-duplicates by URL/title, and
// returns the top MAX_ITEMS. Used as an Astro content-collection loader.

import Parser from "rss-parser";
import {
  feeds,
  watchTerms,
  keywords,
  mutedKeywords,
  WATCH_BOOST,
  WATCH_CAP,
  MAX_ITEMS,
  MAX_PER_SOURCE,
  MAX_AGE_DAYS,
  type FeedSource,
} from "@/data/feeds";

/** Watch-term label list, lowercased once for matching. */
const watchLabels = watchTerms.map((t) => t.label.toLowerCase());

/** Build a Google News RSS search feed for each watch term. */
const watchFeeds: FeedSource[] = watchTerms.map((t) => ({
  name: `Watch · ${t.label}`,
  url: `https://news.google.com/rss/search?q=${encodeURIComponent(t.query)}&hl=en-US&gl=US&ceid=US:en`,
  weight: 1.1,
  cap: WATCH_CAP,
}));

const allFeeds: FeedSource[] = [...feeds, ...watchFeeds];

/** Per-source item cap, keyed by source name (defaults to MAX_PER_SOURCE). */
const sourceCap = new Map(allFeeds.map((f) => [f.name, f.cap ?? MAX_PER_SOURCE]));

export interface ReadingItem {
  /** Stable id (slugified link) — required by Astro's content layer. */
  id: string;
  title: string;
  link: string;
  source: string;
  /** ISO date string, or undefined if the feed omitted one. */
  publishedAt?: string;
  summary: string;
  score: number;
}

const parser = new Parser({
  timeout: 15000,
  // Some feeds rate-limit or block the default Node user-agent.
  headers: {
    "User-Agent":
      "Mozilla/5.0 (compatible; jjswigut-reading/1.0; +https://jjswigut.com/reading)",
    Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml",
  },
});

/** Strip HTML tags and collapse whitespace from a feed snippet. */
function clean(input: string | undefined, max = 220): string {
  if (!input) return "";
  const text = input
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

/** Slugify a URL into a filesystem/id-safe key. */
function toId(link: string): string {
  return link
    .replace(/^https?:\/\//, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
    .slice(0, 120);
}

/** Count distinct keyword hits in a haystack. */
function keywordHits(haystack: string, terms: string[]): number {
  let hits = 0;
  for (const term of terms) {
    if (haystack.includes(term)) hits += 1;
  }
  return hits;
}

/**
 * Score an item. Higher = more interesting / higher on the page.
 *   base 1.0
 *   + 0.6 per matched keyword
 *   + WATCH_BOOST per matched watch-term label
 *   - 1.5 per muted keyword
 *   × recency decay (1.0 today → ~0.5 at MAX_AGE_DAYS)
 *   × source weight
 */
function score(
  title: string,
  summary: string,
  ageDays: number,
  weight: number,
): number {
  const haystack = `${title} ${summary}`.toLowerCase();
  const relevance =
    1 +
    0.6 * keywordHits(haystack, keywords) +
    WATCH_BOOST * keywordHits(haystack, watchLabels);
  const penalty = 1.5 * keywordHits(haystack, mutedKeywords);
  const recency = Math.max(0.2, 1 - (ageDays / MAX_AGE_DAYS) * 0.5);
  return Math.max(0, (relevance - penalty) * recency * weight);
}

async function fetchSource(source: FeedSource): Promise<ReadingItem[]> {
  const feed = await parser.parseURL(source.url);
  const weight = source.weight ?? 1;
  const now = Date.now();
  const items: ReadingItem[] = [];

  for (const entry of feed.items ?? []) {
    const link = entry.link?.trim();
    const title = entry.title?.trim();
    if (!link || !title) continue;

    const dateStr = entry.isoDate ?? entry.pubDate;
    const date = dateStr ? new Date(dateStr) : undefined;
    const ageDays = date ? (now - date.getTime()) / 86_400_000 : MAX_AGE_DAYS;
    if (ageDays > MAX_AGE_DAYS) continue;

    const summary = clean(entry.contentSnippet ?? entry.content ?? entry.summary);

    items.push({
      id: toId(link),
      title,
      link,
      source: source.name,
      publishedAt: date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined,
      summary,
      score: score(title, summary, ageDays, weight),
    });
  }
  return items;
}

/** Fetch, score, dedupe, and rank all sources. Resilient to per-feed failure. */
export async function loadReading(): Promise<ReadingItem[]> {
  const results = await Promise.allSettled(allFeeds.map(fetchSource));

  const all: ReadingItem[] = [];
  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      all.push(...result.value);
    } else {
      // A flaky feed must never break the build — just skip it.
      console.warn(`[reading] skipped ${allFeeds[i].name}: ${result.reason}`);
    }
  });

  // De-dupe by id (same URL), keeping the highest-scoring copy.
  const byId = new Map<string, ReadingItem>();
  for (const item of all) {
    const existing = byId.get(item.id);
    if (!existing || item.score > existing.score) byId.set(item.id, item);
  }

  const ranked = [...byId.values()].sort((a, b) => b.score - a.score);

  // Cap per source so one high-volume feed can't dominate the page, keeping each
  // source's highest-scoring items (the list is already sorted by score).
  const perSource = new Map<string, number>();
  const diversified: ReadingItem[] = [];
  for (const item of ranked) {
    const used = perSource.get(item.source) ?? 0;
    if (used >= (sourceCap.get(item.source) ?? MAX_PER_SOURCE)) continue;
    perSource.set(item.source, used + 1);
    diversified.push(item);
    if (diversified.length >= MAX_ITEMS) break;
  }

  return diversified;
}
