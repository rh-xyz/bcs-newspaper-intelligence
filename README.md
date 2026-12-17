# BCS News Finder — Version 3

## Selected sources only
- Prothom Alo — `prothomalo.com` (Bangla)
- Samakal — `samakal.com` (Bangla)
- Kaler Kantho — `kalerkantho.com` (Bangla)
- The Daily Star — `thedailystar.net` (English)
- Dhaka Tribune — `dhakatribune.com` (English)
- New Age — `newagebd.net` (English)
- The Financial Express — `thefinancialexpress.com.bd` (English)

The app queries Google News RSS with a `site:` restriction for each of these domains and displays results only when the item link matches the selected publisher domain. It does not intentionally include other newspapers.

## Features
- Large typography for mobile reading.
- Category classification: Bangladesh Affairs, International Affairs, Economy, Governance & Constitution, Science & Technology, Environment & Climate, Society.
- Filter by language and newspaper; keyword search.
- Per-newspaper connection status, manual refresh and 30-minute refresh.
- Save/bookmark articles in this browser.
- Copy a BCS-focused analysis prompt and open ChatGPT. No paid AI API is included.

## Important limitations
- This is headline discovery, not a guarantee that every article published by each newspaper is indexed.
- Feed discovery uses Google News RSS through the third-party rss2json conversion service. Either service may rate-limit, change, or become unavailable. A source status of “Unavailable” means the request failed at that check; it does not prove the publisher itself is offline.
- Category labels are automatic keyword-based estimates. Review the article before relying on the category.
- Full article text remains on the publisher website. The app links to the original result and does not bypass paywalls or access controls.
- AI analysis is user-initiated through ChatGPT. The app copies the headline, excerpt, date and link as a prompt; paste the full article text into ChatGPT when available for better analysis.
- Bookmarks are stored in browser localStorage on this device. Clearing browser data may erase them; they do not sync across devices.
- Internet connection is required. GitHub Pages over HTTPS is recommended.

## Deploy
Upload `index.html`, `style.css`, `app.js`, `manifest.webmanifest`, and `README.md` to the root of the existing GitHub repository, replacing the old files. Commit changes and wait for GitHub Pages to deploy. Refresh the app on the phone.
