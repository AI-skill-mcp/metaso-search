---
name: metaso
description: AI-powered web search via Metaso API. Returns Chinese and international search results with AI optimization.
homepage: https://metaso.cn
metadata: {"clawdbot":{"emoji":"🔍","requires":{"bins":["node"],"env":["METASO_API_KEY"]},"primaryEnv":"METASO_API_KEY"}}
---

# Metaso Search

AI-powered web search using Metaso API, optimized for Chinese and international content. Designed for AI agents with clean, relevant results.

## Search

```bash
node {baseDir}/scripts/search.mjs "query"
node {baseDir}/scripts/search.mjs "query" -n 10
node {baseDir}/scripts/search.mjs "query" --deep
node {baseDir}/scripts/search.mjs "query" --topic news
```

## Options

- `-n <count>`: Number of results (default: 5, max: 20)
- `--deep`: Use advanced search for deeper research (slower, more comprehensive)
- `--topic <topic>`: Search topic - `general` (default) or `news`
- `--days <n>`: For news topic, limit to last n days
- `--lang <code>`: Language preference - `zh` (Chinese, default), `en` (English), `all` (both)

## Extract content from URL

```bash
node {baseDir}/scripts/extract.mjs "https://example.com/article"
```

## Features

- Bilingual search support (Chinese/English)
- AI-optimized content extraction
- Advanced filtering and ranking
- Real-time news integration
- Comprehensive coverage of Chinese web

Notes:
- Needs `METASO_API_KEY` from https://metaso.cn
- Metaso is optimized for Chinese and international AI applications
- Use `--deep` for complex research questions
- Use `--topic news` for current events
- Use `--lang zh` for Chinese content, `--lang en` for English content