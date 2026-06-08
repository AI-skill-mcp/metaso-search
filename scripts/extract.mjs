#!/usr/bin/env node

function usage() {
  console.error(`Usage: extract.mjs "https://example.com/article" [--format markdown] [--max-length 5000]`);
  process.exit(2);
}

const args = process.argv.slice(2);
if (args.length === 0 || args[0] === "-h" || args[0] === "--help") usage();

const url = args[0];
let format = "markdown";
let maxLength = 5000;

for (let i = 1; i < args.length; i++) {
  const a = args[i];
  if (a === "--format") {
    format = args[i + 1] ?? "markdown";
    if (!["markdown", "text", "html"].includes(format)) {
      console.error(`Invalid format: ${format}. Must be markdown, text, or html`);
      usage();
    }
    i++;
    continue;
  }
  if (a === "--max-length") {
    maxLength = Number.parseInt(args[i + 1] ?? "5000", 10);
    i++;
    continue;
  }
  console.error(`Unknown arg: ${a}`);
  usage();
}

const apiKey = (process.env.METASO_API_KEY ?? "").trim();
if (!apiKey) {
  console.error("Missing METASO_API_KEY");
  process.exit(1);
}

const body = {
  api_key: apiKey,
  url: url,
  format: format,
  max_length: maxLength,
};

const resp = await fetch("https://api.metaso.cn/v1/extract", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${apiKey}`
  },
  body: JSON.stringify(body),
});

if (!resp.ok) {
  const text = await resp.text().catch(() => "");
  throw new Error(`Metaso Extract failed (${resp.status}): ${text}`);
}

const data = await resp.json();

// Print extracted content
if (data.content) {
  if (format === "markdown") {
    console.log("## Extracted Content\n");
    console.log(data.content);
  } else if (format === "text") {
    console.log(data.content);
  } else if (format === "html") {
    console.log(data.content);
  }
}

// Print metadata
console.log("\n## Metadata\n");
if (data.title) console.log(`Title: ${data.title}`);
if (data.author) console.log(`Author: ${data.author}`);
if (data.published_date) console.log(`Published: ${data.published_date}`);
if (data.word_count) console.log(`Word count: ${data.word_count}`);
console.log(`URL: ${url}\n`);
