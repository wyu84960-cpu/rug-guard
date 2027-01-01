# Rug Guard

Free rug-pull / honeypot checker for Solana memecoins and EVM tokens.
Paste a contract or mint address and get a 0–100 risk score (higher = riskier),
an A–F grade, and an `avoid` / `caution` / `ok_with_caution` action, covering
honeypot behaviour, mint/freeze authority, LP lock, liquidity, and holder
concentration.

- Live site: https://rug-guard.wyu84960.workers.dev
- Docs: https://rug-guard.wyu84960.workers.dev/docs
- MCP endpoint: `https://rug-guard.wyu84960.workers.dev/mcp`
- Health: https://rug-guard.wyu84960.workers.dev/api/health

No signup and no API key for the free checks.

Current live version: **v2.6.6** (see `/api/health`).

## Free vs. full report

| | Free simple check | Full report |
| --- | --- | --- |
| Price | Free | **0.02 USDC** per report via [x402](https://www.x402.org/) |
| REST | `GET /api/check?chain=solana&address=<mint>` | `GET /api/check/full?chain=solana&address=<mint>` |
| MCP tool | `check_token_risk` | `full_token_report` |
| Returns | Risk score, grade, action, and the top red flags | Full breakdown: every red flag, positives, liquidity / holder / authority detail, and confidence |

### Paid batch full reports

`POST /api/check/batch/full` with JSON `{"chain":"base","addresses":["<a>","<b>"]}`
returns a full report per address on a single chain, up to 10 addresses, at
**0.015 USDC per valid address** via x402 (dynamic total, max 0.15 USDC).
Each item reports `ok`, `upstream_failed`, or `timeout`; if some items fail,
the response includes a `retry_token` to re-run just the failed items for free
(one use, valid 10 minutes). The same capability is exposed over MCP as
`full_token_report_batch`. Unpaid calls return HTTP `402` with the x402 terms.
Cross-chain paid batch: `POST /api/check/batch/full` with `items:[{chain,address}]`, 0.015 USDC per item, max 10.

Unpaid calls to the full report return HTTP `402` with a `PAYMENT-REQUIRED`
header describing the x402 payment terms. Payment is in USDC, Base preferred,
Solana as the second option. Public pay-to addresses:

- Base (EVM): `0xc9ea807921de6639e5551055577f59b45e286ee8`
- Solana: `9FC68AGqR7JrH3XQ31utnMHwzdjxJZryHWbfQV9YJJFc`

## Supported chains (13)

Solana, Ethereum, BNB Chain (BSC), Base, Arbitrum, Polygon, Optimism,
Avalanche, zkSync Era, Linea, Scroll, Mantle, and Blast.

Use a chain name (`solana`, `ethereum`, `bsc`, `base`, `arbitrum`, …) or an
EVM chain ID (`1`, `56`, `8453`, `42161`, …).

## MCP tools

Connect any MCP client to `https://rug-guard.wyu84960.workers.dev/mcp`:

| Tool | Price | What it does |
| --- | --- | --- |
| `check_token_risk` | Free | Risk score, grade, action, and top red flags for one token |
| `check_token_risk_batch` | Free | Screen up to 10 token contracts on one chain in a single call |
| `get_trending_tokens` | Free | Currently trending tokens, each with a Rug Guard risk score |
| `compare_tokens` | Free | Compare the safety of multiple tokens side by side |
| `get_risky_today` | Free | Today's riskiest tokens (risk signals only, refreshed daily) |
| `full_token_report` | 0.02 USDC (x402) | Complete risk report with the full breakdown |
| `full_token_report_batch` | 0.015 USDC/address (x402) | Full reports for up to 10 addresses on one chain, with `retry_token` for failed items |

## REST API

```bash
# Free simple check
curl "https://rug-guard.wyu84960.workers.dev/api/check?chain=solana&address=<mint>"

# Batch check (free, up to 10)
curl "https://rug-guard.wyu84960.workers.dev/api/check/batch?chain=base&addresses=<a>,<b>"

# Trending tokens with risk scores (free)
curl "https://rug-guard.wyu84960.workers.dev/api/trending"

# Today's riskiest tokens (free, refreshed daily)
curl "https://rug-guard.wyu84960.workers.dev/api/risky-today"

# Full report — unpaid returns 402 with x402 payment terms
curl -i "https://rug-guard.wyu84960.workers.dev/api/check/full?chain=solana&address=<mint>"

# Paid batch full reports (0.015 USDC/address, max 10, single chain)
# Unpaid returns 402; failed items come back with a retry_token
curl -i -X POST "https://rug-guard.wyu84960.workers.dev/api/check/batch/full" \
  -H 'content-type: application/json' \
  -d '{"chain":"base","addresses":["<a>","<b>"]}'
```

Machine-readable discovery: `/openapi.json`, `/llms.txt`, `/agent.json`,
`/.well-known/x402.json`, and `/.well-known/mcp/server-card.json` on the live
site. See the [docs](https://rug-guard.wyu84960.workers.dev/docs) for details.

## How it works

Rug Guard is a single-file [Cloudflare Worker](https://workers.cloudflare.com/)
(`src/worker.js`) with no build step. It aggregates public data from
DexScreener, GeckoTerminal, Jupiter, RugCheck, Honeypot.is, GoPlus,
DexPaprika, and DefiLlama, then scores the token. x402 payments are verified
and settled through a facilitator; no payment credentials are stored in this
repository.

## Run your own

```bash
cp wrangler.toml.example wrangler.toml
# edit wrangler.toml: set your worker name and your own pay-to addresses
# in src/worker.js (PAY_TO / PAY_TO_EVM) if you want to charge for reports
npx wrangler deploy
```

## Disclaimer

Risk scores are heuristics based on public on-chain and market data. They are
not financial advice and do not constitute investment advice, and cannot
guarantee a token is safe. Always do your own research.

## License

[MIT](LICENSE)
