# Item 4: 20 Free Google AI Plugins & Agent Tools Explorer

Interactive audit and catalog of the 20 free Google AI plugins and open-source agent tools referenced in Instagram save `DhQYMHcvjAz` (the Elephant Goldfish post).

## What it is

- Transcribed `DhQYMHcvjAz` with `reelscan.py`, identifying the four tools explicitly named in the reel (**Elephant-Goldfish Model**, **Stitch Skills**, **Google Workspace CLI `gws`**, and **Addy Osmani's Agent Skills**) plus 16 official open-source Google AI agent plugins, MCP servers, and CLI utilities.
- Flags which tools are already installed in this environment (`egm`, `chrome-devtools-mcp`, `conductor`, `firebase`), which were already tested/skipped (`stitch-skills`), and which new ones are highest value to try next (`gws`, `langextract`, `genai-toolbox`, `osv-scanner`, `magika`).
- Provides instant search, category filters, status filters, one-click copyable install commands, and direct GitHub repository links.

## How it was made

- Vanilla HTML, CSS, and ES modules (`index.html`, `style.css`, `app.js`) with zero dependencies and zero build step.

## How to run it

```bash
python3 -m http.server 8004 --directory /Users/ishu_mac/Documents/Antigravity_Lab/04-google-ai-plugins-guide
```

Open `http://127.0.0.1:8004` in a browser.
