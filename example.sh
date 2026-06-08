#!/bin/bash

# Example usage of Metaso AI Search for OpenClaw
# This script demonstrates various search capabilities

# Set your API key (replace with your actual key)
export METASO_API_KEY="your_api_key_here"

echo "=== Metaso AI Search Examples ==="
echo ""

# Example 1: Basic Chinese search
echo "1. Basic Chinese search:"
echo "node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs \"人工智能最新发展\""
echo ""

# Example 2: English search
echo "2. English search:"
echo "node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs \"AI trends 2026\" --lang en"
echo ""

# Example 3: News search
echo "3. News search:"
echo "node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs \"科技新闻\" --topic news --days 7"
echo ""

# Example 4: Advanced search
echo "4. Advanced search with more results:"
echo "node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/search.mjs \"机器学习应用\" -n 10 --deep"
echo ""

# Example 5: Content extraction
echo "5. Content extraction:"
echo "node /Users/liubo/.openclaw/workspace/skills/metaso-search/scripts/extract.mjs \"https://example.com/article\""
echo ""

echo "=== Usage Instructions ==="
echo "1. Replace 'your_api_key_here' with your actual Metaso API key"
echo "2. Make sure the scripts have executable permissions"
echo "3. Use these commands in your OpenClaw environment"