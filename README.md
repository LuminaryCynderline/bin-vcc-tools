# BIN VCC Tools

> ⚠️ **Educational Use Only** — This tool is strictly for educational, research, and software testing purposes.

A fullstack Next.js application providing three educational tools for understanding credit card BIN structures and the Luhn algorithm.

## Features

### 💳 Card Generator
- Generate syntactically valid credit card numbers using the Luhn algorithm
- Specify BIN prefix, expiry month/year, and CVV (or leave blank for random values)
- Generate 1–100 cards at once
- Copy all results to clipboard

### 🔢 BIN Generator
- Generate Bank Identification Numbers by card scheme (Visa, Mastercard, Amex, Discover)
- Two modes: Random (scheme-based prefix rules) or Database (from cached BINs)
- Generate 1–100 BINs at once

### 🔍 BIN Checker
- Look up BIN information: scheme, type, brand, country, bank, prepaid status
- Priority lookup: Local cache → BINList.net → RapidAPI
- Results cached locally in `data/bins.json`
- Responsive table/card display with live/die status indicators

## Tech Stack

- **Next.js 16** — App Router, TypeScript
- **Tailwind CSS 4** — Utility-first styling
- **Luhn Algorithm** — Card number generation/validation
- **BINList.net** — Free BIN lookup API (5 req/hour)
- **RapidAPI** — Fallback BIN lookup (optional)
- **Local JSON DB** — `data/bins.json` for caching

## Getting Started

### Prerequisites
- [Bun](https://bun.sh) installed

### Installation

```bash
bun install
```

### Environment Variables

Copy `.env.local` and configure (optional):

```env
RAPIDAPI_KEY=your_key_here
RAPIDAPI_HOST=bin-ip-checker.p.rapidapi.com
```

### Development

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
bun build
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-cards/route.ts   # POST /api/generate-cards
│   │   ├── generate-bins/route.ts    # POST /api/generate-bins
│   │   └── check-bin/route.ts        # POST /api/check-bin
│   ├── page.tsx                      # Homepage with tabs
│   ├── about/page.tsx
│   ├── disclaimer/page.tsx
│   ├── privacy/page.tsx
│   └── support/page.tsx
├── components/
│   ├── CardGenerator.tsx
│   ├── BinGenerator.tsx
│   ├── BinChecker.tsx
│   ├── Tabs.tsx
│   └── ThemeToggle.tsx
└── lib/
    ├── luhn.ts          # Luhn algorithm
    ├── fileDb.ts        # JSON file database
    ├── binlist.ts       # BINList.net API client
    └── rapidapi.ts      # RapidAPI client
data/
└── bins.json            # Local BIN cache (auto-created)
```

## API Reference

### POST /api/generate-cards

```json
{
  "bin": "411111",     // optional, 6 digits
  "count": 10,         // 1-100
  "month": "12",       // optional, MM
  "year": "28",        // optional, YY
  "cvv": "123"         // optional
}
```

Response:
```json
{
  "cards": ["4111111111111111|12|28|123"]
}
```

### POST /api/generate-bins

```json
{
  "type": "visa",      // visa | mastercard | amex | discover
  "count": 10,         // 1-100
  "mode": "random"     // random | db
}
```

Response:
```json
{
  "bins": ["411111", "412345"]
}
```

### POST /api/check-bin

```json
{
  "bins": ["411111", "520000"]
}
```

Response:
```json
[
  {
    "bin": "411111",
    "source": "binlist",
    "data": {
      "scheme": "visa",
      "type": "debit",
      "brand": "Visa",
      "country": "United States",
      "bank": "Chase",
      "prepaid": false
    }
  }
]
```

## Deployment

Deploy to Vercel:

```bash
vercel deploy
```

Add `RAPIDAPI_KEY` to Vercel environment variables if needed.

> **Note:** The `data/bins.json` file is used for local caching. On Vercel (serverless), the file system is read-only in production. Consider using a database (e.g., Vercel KV) for persistent caching in production.

## License

MIT — For educational use only. See [DISCLAIMER](http://localhost:3000/disclaimer).
