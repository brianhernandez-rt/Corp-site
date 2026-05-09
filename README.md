# Rutter corpsite

Marketing site for Rutter — the Unified API for integrated B2B financial products.

Built with Next.js 14 (App Router) and Tailwind CSS.

## Stack

- Next.js 14 + React 18 + TypeScript
- Tailwind CSS with a brand-tuned theme (violet gradient, monospace display)
- All routes statically prerendered

## Pages

- `/` — Home: Financial OS thesis, platform stack, customers, Erebor proof point
- `/platform` — Platform overview, infrastructure layer
- `/platform/unified-api` — Unified API resource model
- `/platform/mcp` — Agent Protocols (MCP) understand → predict → act → orchestrate
- `/platform/embedded-erp` — Embedded ERP rollout, supported ERPs, ~7-week timeline
- `/solutions` — Bank Feeds, Bill Pay, Invoicing, Lending, FX, Payroll, Tax, FP&A
- `/solutions/bank-feeds` — Bank Feeds deep dive (two-path model, Erebor case)
- `/coverage` — Full read/write coverage list
- `/customers` — Customer logos, case studies, partners
- `/pricing` — Starter / Growth / Enterprise + SLA table
- `/about` — Thesis, leadership, values
- `/contact` — Sales contact form

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all routes prerender as static)
npm start        # serve the prod build
```
