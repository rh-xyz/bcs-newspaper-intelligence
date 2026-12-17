# BCS News Finder — Version 2

A simplified, large-font, mobile-friendly BCS news discovery PWA.

## What it does
- Fetches Google News RSS search results through rss2json and groups them into BCS-relevant categories.
- Includes Bangla and English publisher searches for Prothom Alo, Samakal, Jugantor, Kaler Kantho, The Daily Star, Dhaka Tribune, The Business Standard, bdnews24 and BBC Bangla.
- Filters by category, language and keyword; opens the original publisher article.
- Creates a BCS-focused analysis prompt and copies it to clipboard, then opens ChatGPT. No paid AI API is embedded.
- Uses larger typography for phone reading.

## Important limitations
- Feed results and availability depend on Google News, publishers, and the third-party rss2json service. Some sources may fail or return fewer items. This is a curated search feed, not a guarantee that every newspaper article is indexed.
- Headlines/excerpts are displayed with links to original publishers; full article text is not copied into this app. Paste accessible article text into ChatGPT for detailed analysis.
- ChatGPT analysis is user-initiated. There is no automatic AI summarisation in the background and no API key is required.
- Because the app is static, it needs an internet connection to fetch headlines. GitHub Pages hosting over HTTPS is recommended. Browser/PWA local storage is not used for article archives in this simple version.
- rss2json is a third-party service and may impose rate limits or change availability.

## Publish on GitHub Pages
Upload the files in this folder to the root of your existing repository, replacing the previous version. Commit, then open Settings → Pages and ensure deployment is enabled from `main` / root. Refresh the installed app after deployment.
