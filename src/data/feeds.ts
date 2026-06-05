// Curated sources for the Reading aggregator.
//
// Articles are pulled from these feeds at BUILD TIME, scored by keyword match +
// watch-term match + recency + per-source weight, de-duplicated, capped per
// source, and rendered on /reading. Nothing runs at request time — a scheduled
// rebuild (see .github/workflows/reading.yml) keeps the page fresh.
//
// The feed leans toward Kotlin / Compose / Android / open source, with a healthy
// strand of AI: model releases and specific topics you're watching (see
// `watchTerms`). Re-balance via `weights`, `keywords`, `watchTerms`, or `mutedKeywords`.

export interface FeedSource {
  /** Display name shown as the source chip. */
  name: string;
  /** RSS or Atom feed URL. */
  url: string;
  /** Score multiplier for items from this source (1 = neutral, >1 boosts). */
  weight?: number;
  /** Max items from this source (defaults to MAX_PER_SOURCE). */
  cap?: number;
}

export const feeds: FeedSource[] = [
  // — Android / Kotlin / Compose (the core) —
  { name: "Android Developers", url: "https://android-developers.googleblog.com/feeds/posts/default", weight: 1.3 },
  { name: "Kotlin Blog", url: "https://blog.jetbrains.com/kotlin/feed/", weight: 1.4 },
  { name: "Android Weekly", url: "https://androidweekly.net/rss.xml", weight: 1.3 },
  { name: "Jake Wharton", url: "https://jakewharton.com/atom.xml", weight: 1.4 },
  { name: "Chris Banes", url: "https://chrisbanes.me/index.xml", weight: 1.3 },
  { name: "Zac Sweers", url: "https://www.zacsweers.dev/rss/", weight: 1.3 },
  { name: "Jorge Castillo", url: "https://newsletter.jorgecastillo.dev/feed", weight: 1.2 },
  { name: "ProAndroidDev", url: "https://proandroiddev.com/feed", weight: 1.1 },
  { name: "Medium · Compose", url: "https://medium.com/feed/tag/jetpack-compose", weight: 1.0 },
  { name: "Medium · Android", url: "https://medium.com/feed/tag/android-development", weight: 1.0 },
  { name: "Touchlab (KMP)", url: "https://touchlab.co/feed/", weight: 1.1 },
  { name: "Cash App Code", url: "https://code.cash.app/feed.xml", weight: 1.3 },

  // — Cool open-source projects —
  { name: "GitHub Trending · Kotlin", url: "https://mshibanami.github.io/GitHubTrendingRSS/daily/kotlin.xml", weight: 1.4 },

  // — AI: models, research, open weights —
  { name: "Simon Willison", url: "https://simonwillison.net/atom/everything/", weight: 1.2 },
  { name: "Latent Space", url: "https://www.latent.space/feed", weight: 1.1 },
  { name: "Import AI", url: "https://jack-clark.net/feed/", weight: 1.0 },
  { name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml", weight: 1.1 },
  { name: "OpenAI", url: "https://openai.com/news/rss.xml", weight: 1.0 },
  { name: "Google AI", url: "https://blog.google/technology/ai/rss/", weight: 0.9 },

  // — General tech —
  { name: "Hacker News", url: "https://hnrss.org/frontpage?points=200", weight: 0.9 },
];

/**
 * Topics you specifically want news on. Each becomes (1) a targeted Google News
 * feed AND (2) a strong scoring boost wherever the label appears in any source.
 * Add a row to start tracking something new.
 *   label — short name shown as the source chip ("Watch · <label>")
 *   query — Google News search query (OR supported); make it specific to cut noise
 */
export interface WatchTerm {
  label: string;
  query: string;
}

export const watchTerms: WatchTerm[] = [
  { label: "Hermes", query: "Nous Hermes AI model" },
  { label: "OpenClaw", query: "OpenClaw" },
  { label: "Model releases", query: "new AI model release weights" },
];

/** Extra score added per watch-term label found in an item (vs. ~0.6 per keyword). */
export const WATCH_BOOST = 0.9;

/** Max items per watch feed — kept low so many outlets covering one story don't flood the top. */
export const WATCH_CAP = 3;

/**
 * Keyword scoring. The more of these a title/summary matches, the higher it ranks.
 * Weighted toward Android / Kotlin / Compose / open source, with AI + model terms.
 */
export const keywords: string[] = [
  // Kotlin & language
  "kotlin",
  "kotlinx",
  "coroutine",
  "suspend",
  "flow",
  "multiplatform",
  "kmp",
  "jetbrains",
  "ksp",
  // Compose & UI
  "compose",
  "jetpack",
  "material",
  // Android platform & tooling
  "android",
  "gradle",
  "dagger",
  "hilt",
  "room",
  "sdk",
  // Open source / projects
  "open source",
  "open-source",
  "open weights",
  "open-weights",
  "github",
  "library",
  "release",
  "released",
  // AI: models & research
  "ai",
  "llm",
  "agent",
  "agentic",
  "model",
  "gpt",
  "claude",
  "gemini",
  "llama",
  "mistral",
  "qwen",
  "gemma",
  "deepseek",
  "nous",
  "benchmark",
  "fine-tun",
  "inference",
  "developer",
  "tooling",
];

/** Items matching these are pushed DOWN (noise you'd rather not see). */
export const mutedKeywords: string[] = [
  "sponsored",
  "deal of the day",
  "coupon",
  "horoscope",
  "best deals",
];

/** How many items to render on the page. */
export const MAX_ITEMS = 60;

/** Max items from any single source, so one high-volume feed can't flood the page. */
export const MAX_PER_SOURCE = 6;

/** Items older than this (days) are dropped. */
export const MAX_AGE_DAYS = 30;
