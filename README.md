# Customer Conversion & Engagement Dashboard

Practical challenge for the Vision Ecommerce Senior Developer role: a small dashboard
pulling from a public mock API, showing at least one useful metric.

**Live:** _add the deployed URL here after deploy_

## What it shows

Built on [jsonplaceholder](https://jsonplaceholder.typicode.com), which has no real
ecommerce fields. To still produce a decision-shaped metric instead of just listing raw
JSON, each user's `todos` stand in for **orders** and `completed` stands in for
**fulfilled/converted** — the only pair of fields in the API shaped like an
attempt-vs-success ratio. From that:

- **Overall conversion rate** — fulfilled orders / total orders, company-wide.
- **Per-customer conversion rate** — who is converting well vs. who looks like they're
  drifting toward churn (`posts` as a rough proxy for engagement/content on top).
- Two ranked views: top performers and an at-risk list, i.e. where a retention nudge
  would go first.

This mirrors the actual ask behind the challenge: turning a raw feed into something an
operator could act on, not just rendering numbers.

## Stack

Next.js 14 (App Router) + TypeScript, zero UI dependencies. Data is fetched
server-side in a React Server Component and the page ships statically — no client-side
loading state needed for a dataset this size.

Pinned to `next@14.2.35` (not `14.2.4`) to avoid a known CVE in the line — small thing,
but access/security hygiene is explicitly part of the role.

**Deliberately not using:** a client-side query cache (TanStack Query/SWR) or list
virtualization (react-window). Both are the right call once the data volume grows — e.g.
if this pulled in `/comments` (500 rows) as a live, client-rendered table — but at 10
customers and 5-row tables they'd be complexity with no payoff. Keeping the challenge
short meant leaving them out, not forgetting them.

## Running locally

```bash
npm install
npm run dev
```
