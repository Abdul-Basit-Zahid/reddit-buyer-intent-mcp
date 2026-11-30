#!/usr/bin/env node
import { serve } from './kit.js';
const tools = [
    {
        "name": "find_buyer_intent",
        "description": "NOT AVAILABLE: returns an error and no data. Reddit is reported to require approval for API access and written permission for commercial use, and this project has neither.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "nicheOrKeyword": {
                    "type": "string",
                    "description": "Industry or software category (e.g. \"email marketing\", \"CRM\", \"video editor\")."
                },
                "subreddits": {
                    "type": "string",
                    "description": "Optional comma-separated subreddits (e.g. \"SaaS,Entrepreneur,marketing\")."
                },
                "limit": {
                    "type": "number",
                    "description": "Max leads to return (up to 30). Defaults to 15.",
                    "default": 15
                }
            },
            "required": [
                "nicheOrKeyword"
            ]
        }
    },
    {
        "name": "analyze_subreddit_sentiment",
        "description": "NOT AVAILABLE: returns an error and no data. Reddit is reported to require approval for API access and written permission for commercial use, and this project has neither.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "subreddit": {
                    "type": "string",
                    "description": "Subreddit name (without r/)."
                },
                "topic": {
                    "type": "string",
                    "description": "Specific tool or concept to evaluate."
                }
            },
            "required": [
                "subreddit",
                "topic"
            ]
        }
    },
    {
        "name": "get_post_discussions",
        "description": "NOT AVAILABLE: returns an error and no data. Reddit is reported to require approval for API access and written permission for commercial use, and this project has neither.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "postUrlOrId": {
                    "type": "string",
                    "description": "Reddit post permalink or ID."
                }
            },
            "required": [
                "postUrlOrId"
            ]
        }
    }
];
// No permitted data source, so every call fails clearly. Never return example data.
async function handle(_tool, _args) {
    return { success: false, error: "Reddit search is not available from this server. Reddit is reported to require approval for API access and written permission for commercial use, and this project has neither. No data is returned." };
}
await serve('reddit-buyer-intent-mcp', '2.0.0', tools, handle);
