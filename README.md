# reddit-buyer-intent-mcp

[![smithery badge](https://smithery.ai/badge/reddit-buyer-intent-mcp)](https://smithery.ai/server/reddit-buyer-intent-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP](https://img.shields.io/badge/MCP-1.6.0-green.svg)](https://modelcontextprotocol.io/)

Reddit Buyer Intent & Social Listening MCP Server for Claude & Cursor. Detect purchase intent, tool alternatives, and complaints. Built for **Claude Desktop**, **Cursor IDE**, **Windsurf**, and **Cline**.

---

## ⚡ Quick Start

### 1. Claude Desktop Setup
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "reddit-buyer-intent-mcp": {
      "command": "npx",
      "args": ["-y", "reddit-buyer-intent-mcp"]
    }
  }
}
```

### 2. Cursor IDE Setup
Navigate to **Cursor Settings** > **Features** > **MCP Servers** > **Add New MCP Server**:
- **Name**: `reddit-buyer-intent-mcp`
- **Type**: `command`
- **Command**: `npx -y reddit-buyer-intent-mcp`

---

## 🛠️ Available MCP Tools

| Tool | Description | Key Parameters |
|---|---|---|
| `find_buyer_intent` | Search Reddit for high-intent purchasing queries and recommendation requests. | `nicheOrKeyword, subreddits, limit` |
| `analyze_subreddit_sentiment` | Analyze sentiment, product discussions, and recurring pain points in a subreddit. | `subreddit, topic` |
| `get_post_discussions` | Fetch top discussions and purchase consideration threads. | `postUrlOrId` |


---

## 🚀 Cloud Scaling & Enterprise Usage

Need automated cloud scheduling, bulk processing, or webhook integration?
Use the companion Apify Actor:
👉 **[reddit-buyer-intent-mcp on Apify](https://apify.com/abzalp/reddit-buyer-intent-finder)**

---

## 📄 License
MIT © 2026 Abdul-Basit-Zahid
