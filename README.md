# Metaso AI Search for OpenClaw

This skill adds Metaso AI search functionality to OpenClaw, providing Chinese and international web search capabilities.

## Setup

1. **Get API Key**:
   - Visit https://metaso.cn to get your API key
   - Create an account and generate an API key

2. **Set Environment Variable**:
   ```bash
   export METASO_API_KEY="your_api_key_here"
   ```

   Or add to your shell profile:
   ```bash
   echo 'export METASO_API_KEY="your_api_key_here"' >> ~/.zshrc
   source ~/.zshrc
   ```

## Usage

### Basic Search
```bash
node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs "人工智能发展"
```

### English Search
```bash
node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs "AI development" --lang en
```

### Advanced Search
```bash
# Get 10 results
node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs "机器学习" -n 10

# Deep search for complex topics
node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs "量子计算" --deep

# News search
node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs "科技新闻" --topic news --days 7
```

### Content Extraction
```bash
# Extract content from URL
node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/extract.mjs "https://example.com/article"
```

## Features

- **Bilingual Support**: Chinese and English search
- **AI Optimization**: AI-enhanced search results
- **News Integration**: Real-time Chinese news
- **Content Extraction**: Clean content from web pages
- **Flexible Options**: Customizable search parameters

## Troubleshooting

1. **API Key Error**: Make sure `METASO_API_KEY` is set
2. **Network Issues**: Ensure you have internet connectivity
3. **Permission Issues**: Scripts have executable permissions

## Comparison with Brave Search

| Feature | Metaso | Brave |
|---------|--------|-------|
| Language | Chinese/English | English |
| Coverage | Chinese web + International | International |
| AI Optimization | Yes | Yes |
| News Focus | Chinese news | Global news |
| Setup | Custom skill | Built-in |

This skill provides a complementary search capability when Brave search has connectivity issues.