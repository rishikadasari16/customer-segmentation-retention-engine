# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Customer intelligence dashboard

The first version is a clearly labelled demo workspace. Sample analytics live in
`src/data/demo.ts`; no customer analytics are calculated in the browser. Seven
content routes share the dashboard shell, charts, customer tables and upload dialog.

### Python service preparation

Set `VITE_API_BASE_URL` using `.env.example` (default: `http://localhost:8000`).
For a deployed dashboard, use an HTTPS service URL; localhost refers to the
visitor's own computer. Configure FastAPI CORS for the dashboard origin.

`src/services/analytics.ts` exposes these planned endpoints:

| Endpoint | Expected contract |
| --- | --- |
| `GET /api/health` | Successful HTTP response |
| `POST /api/analyze` | Multipart workbook under the `file` field |
| `GET /api/customers` | Customer array matching `customerSchema` |
| `GET /api/segments` | Segment array matching `segmentSchema` |
| `GET /api/retention` | Cohort array matching `retentionSchema` |
| `GET /api/at-risk` | Customer array matching `customerSchema` |
| `GET /api/export/at-risk` | Downloadable CSV blob |

Schemas are in `src/types/analytics.ts`. Segment colors must map to the dashboard's
semantic chart tokens. Finalize the Python response contract before replacing
demo reads with these services. The upload dialog checks service health, accepts
`.xlsx` and `.xls` files, submits only to the Python service and reports connection
errors without changing demo analytics. A successful upload does not yet replace
the demo dashboard with service results. No Python backend, authentication or
persistent storage is included in this preview.

The date selector changes chart ranges only; summary metrics remain labelled
six-month demo totals. CSV exports contain the currently filtered sample rows;
the downloadable summary is a clearly labelled text report.

### Quality checks

Run `bun run lint` and `bunx vitest run --maxWorkers=2`. Workbook-extension tests
and the root-route regression test are included. Browser verification covers all
seven pages, chart ranges, risk filtering, customer search, empty states, customer
details, CSV/report downloads, rejected uploads, disconnected-service errors and
mobile navigation.
