import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import {
  Users,
  DollarSign,
  ShoppingBag,
  ShieldAlert,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Info,
  HeartPulse,
  TrendingUp,
  FileChartColumn,
  ChevronRight,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  RevenueChart,
  SegmentChart,
  RetentionChart,
  RfmChart,
  ValueChart,
} from "@/components/dashboard/charts";
import { CustomerTable } from "@/components/dashboard/customer-table";
import { useDashboard } from "@/components/dashboard/shell";
import { segments, cohorts, customers, revenuePeriodTotals } from "@/data/demo";
import { downloadFile, exportCustomers } from "@/services/analytics";

function Panel({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
}): ReactElement {
  return (
    <section className="panel">
      <div className="flex items-center justify-between gap-3 px-5 pt-5">
        <div>
          <h2 className="text-sm font-medium">{title}</h2>
          {subtitle === undefined ? null : (
            <p className="mt-1.5 text-[11px] text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
function MetricCards(): ReactElement {
  const cards = [
    {
      label: "Total customers",
      value: "12,400",
      change: "12.8%",
      icon: Users,
      down: false,
      detail: "vs. previous 6 months",
    },
    {
      label: "Total revenue",
      value: "$1,245,580",
      change: "18.6%",
      icon: DollarSign,
      down: false,
      detail: "vs. previous 6 months",
    },
    {
      label: "Total orders",
      value: "38,642",
      change: "9.2%",
      icon: ShoppingBag,
      down: false,
      detail: "vs. previous 6 months",
    },
    {
      label: "At-risk customers",
      value: "1,488",
      change: "4.3%",
      icon: ShieldAlert,
      down: true,
      detail: "vs. previous 6 months",
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div className="panel px-5 py-5" key={card.label}>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{card.label}</span>
            <card.icon className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-4 text-[27px] font-semibold">{card.value}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-[10px] text-positive">
              {card.down ? (
                <ArrowDownRight className="size-3" />
              ) : (
                <ArrowUpRight className="size-3" />
              )}
              {card.change}
            </span>
            <span className="text-[10px] text-muted-foreground">{card.detail}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
function SegmentLegend(): ReactElement {
  return (
    <div className="space-y-3 px-5 pb-5">
      {segments.map((segment) => (
        <div key={segment.name} className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-2 text-muted-foreground">
            <svg className="size-2" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="4" fill={segment.color} />
            </svg>
            {segment.name}
          </span>
          <span>
            {String(segment.share)}%{" "}
            <span className="ml-3 text-muted-foreground">{segment.count.toLocaleString()}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
export function OverviewPage(): ReactElement {
  const { period, search } = useDashboard();
  return (
    <div className="space-y-5">
      <MetricCards />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.8fr_1fr]">
        <Panel
          title="Revenue trend"
          subtitle="Revenue performance over time"
          action={
            <span className="badge">
              Monthly <ChevronRight className="size-3" />
            </span>
          }
        >
          <div className="mt-5 flex items-end gap-3 px-5">
            <strong className="text-2xl font-semibold">
              {period === "1"
                ? revenuePeriodTotals["1"]
                : period === "3"
                  ? revenuePeriodTotals["3"]
                  : revenuePeriodTotals["6"]}
            </strong>
            <span className="mb-1 flex items-center gap-1 text-[10px] text-positive">
              <TrendingUp className="size-3" />
              18.6%
            </span>
          </div>
          <div className="flex items-center gap-4 px-5 pt-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-3 bg-primary" />
              Current period
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-3 bg-muted-foreground" />
              Previous period
            </span>
          </div>
          <div className="px-4 pb-5">
            <RevenueChart period={period} />
          </div>
        </Panel>
        <Panel
          title="Customer segments"
          subtitle="How your customers are distributed"
          action={
            <Link
              to="/segmentation"
              aria-label="View customer segments"
              className="text-muted-foreground"
            >
              <ArrowUpRight className="size-4" />
            </Link>
          }
        >
          <SegmentChart />
          <SegmentLegend />
        </Panel>
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.8fr_1fr]">
        <CustomerTable compact globalSearch={search} />
        <Panel title="Segment summary" subtitle="A closer look at customer value">
          <div className="mt-5 px-5">
            <div className="mb-4 flex justify-between text-[10px] text-muted-foreground">
              <span>Segment</span>
              <span>Revenue</span>
            </div>
            {segments.map((segment) => (
              <Link
                to="/segmentation"
                key={segment.name}
                className="flex items-center justify-between border-t border-border py-4"
              >
                <div>
                  <p className="text-xs">{segment.name}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {segment.count.toLocaleString()} customers
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs">${segment.revenue.toLocaleString()}</span>
                  <ChevronRight className="size-3 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </div>
          <Link
            to="/segmentation"
            className="flex items-center justify-center gap-2 border-t border-border py-3 text-[11px] text-muted-foreground hover:text-foreground"
          >
            View all segments
            <ArrowUpRight className="size-3" />
          </Link>
        </Panel>
      </div>
    </div>
  );
}
export function SegmentationPage(): ReactElement {
  const [filter, setFilter] = useState("All segments");
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.6fr]">
        <Panel title="Segment distribution" subtitle="12,400 sample customers">
          <SegmentChart />
          <SegmentLegend />
        </Panel>
        <Panel title="Revenue contribution" subtitle="Sample revenue by customer segment">
          <div className="space-y-6 p-5 pt-7">
            {segments.map((segment) => (
              <div key={segment.name}>
                <div className="mb-2 flex justify-between text-xs">
                  <span>{segment.name}</span>
                  <span className="text-muted-foreground">${segment.revenue.toLocaleString()}</span>
                </div>
                <svg width="100%" height="8" className="rounded">
                  <rect width="100%" height="8" rx="4" fill="var(--muted)" />
                  <rect
                    width={`${String(segment.share * 2.5)}%`}
                    height="8"
                    rx="4"
                    fill={segment.color}
                  />
                </svg>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="flex items-center justify-between">
        <h2 className="text-sm">Customer segments</h2>
        <select
          aria-label="Segment filter"
          className="control"
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value);
          }}
        >
          <option>All segments</option>
          {segments.map((segment) => (
            <option key={segment.name}>{segment.name}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {segments
          .filter((segment) => filter === "All segments" || segment.name === filter)
          .map((segment) => (
            <div className="panel p-5" key={segment.name}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">{segment.name}</h3>
                <Users className="size-4 text-muted-foreground" />
              </div>
              <p className="mt-2 min-h-9 text-xs leading-5 text-muted-foreground">
                {segment.description}
              </p>
              <div className="mt-5 flex justify-between">
                <div>
                  <p className="text-xl font-medium">{segment.count.toLocaleString()}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Customers · {String(segment.share)}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-medium">
                    ${Math.round(segment.revenue / 1000).toLocaleString()}k
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">Revenue contribution</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="mt-5 h-7 w-full justify-between border-t border-border px-0 pt-3 text-xs text-muted-foreground"
                onClick={() => {
                  setSelected(selected === segment.name ? null : segment.name);
                }}
              >
                Segment details
                <ArrowUpRight />
                {selected === segment.name ? <span className="sr-only">Expanded</span> : null}
              </Button>
              {selected === segment.name ? (
                <p className="mt-4 text-xs leading-6 text-muted-foreground">
                  {segment.description} Sample segment includes {segment.count.toLocaleString()}{" "}
                  customers. Explore individual RFM scores in Customer Explorer.
                </p>
              ) : null}
            </div>
          ))}
      </div>
    </div>
  );
}
export function RfmPage(): ReactElement {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            name: "Recency",
            value: "24 days",
            desc: "Average time since last purchase",
            tooltip:
              "Days since a customer's last order. A smaller value indicates a more recent purchase.",
          },
          {
            name: "Frequency",
            value: "3.1 orders",
            desc: "Average orders per customer",
            tooltip: "Number of purchases made by a customer during the analysis period.",
          },
          {
            name: "Monetary",
            value: "$100.45",
            desc: "Average customer value",
            tooltip: "Total money spent by a customer during the analysis period.",
          },
        ].map((metric) => (
          <div key={metric.name} className="panel p-5">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {metric.name}
              <span title={metric.tooltip} tabIndex={0} aria-label={metric.tooltip}>
                <Info className="size-3" />
              </span>
            </div>
            <p className="mt-4 text-2xl font-semibold">{metric.value}</p>
            <p className="mt-3 text-xs text-muted-foreground">{metric.desc}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="RFM score distribution" subtitle="Sample customers by overall RFM score">
          <div className="p-5">
            <RfmChart />
          </div>
        </Panel>
        <Panel
          title="Customer value analysis"
          subtitle="Revenue contribution across behavioral segments"
        >
          <div className="p-5">
            <ValueChart />
          </div>
        </Panel>
      </div>
      <CustomerTable />
    </div>
  );
}
export function RetentionPage(): ReactElement {
  const { period } = useDashboard();
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { title: "Customer retention", value: "86.0%", icon: HeartPulse },
          { title: "Repeat purchase rate", value: "64.2%", icon: ShoppingBag },
          { title: "Average customer lifetime", value: "8.4 months", icon: Users },
        ].map((metric) => (
          <div className="panel p-5" key={metric.title}>
            <div className="flex justify-between text-xs text-muted-foreground">
              {metric.title}
              <metric.icon className="size-4" />
            </div>
            <p className="mt-4 text-2xl font-semibold">{metric.value}</p>
            <p className="mt-3 text-[10px] text-muted-foreground">Sample metric · Jun–Nov 2026</p>
          </div>
        ))}
      </div>
      <Panel
        title="Monthly cohort retention"
        subtitle="Percentage of each customer cohort returning in subsequent months"
      >
        <div className="table-scroll p-5">
          <table className="w-full min-w-[650px] text-xs">
            <thead>
              <tr className="h-10 text-left text-muted-foreground">
                <th className="font-normal">Cohort</th>
                <th className="font-normal">Customers</th>
                {[0, 1, 2, 3, 4, 5].map((month) => (
                  <th className="text-center font-normal" key={month}>
                    Month {String(month)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cohorts.slice(-Number(period)).map((cohort) => (
                <tr key={cohort.month}>
                  <td>{cohort.month}</td>
                  <td className="text-muted-foreground">{cohort.customers.toLocaleString()}</td>
                  {[0, 1, 2, 3, 4, 5].map((month) => {
                    const value = cohort.values[month];
                    return (
                      <td
                        key={month}
                        className={`cohort-cell ${value === undefined ? "" : value >= 85 ? "cohort-strong" : value >= 75 ? "cohort-medium" : "cohort-soft"}`}
                      >
                        {value === undefined ? "—" : `${String(value)}%`}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[10px] text-muted-foreground">
            — Cohort has not yet reached this month · All values are sample data
          </p>
        </div>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Panel title="Retention trend" subtitle="Monthly returning customer rate">
          <div className="p-5">
            <RetentionChart period={period} />
          </div>
        </Panel>
        <Panel title="Retention insights" subtitle="Highlights from the sample dataset">
          <div className="space-y-6 p-5 pt-7">
            <div>
              <TrendingUp className="mb-3 size-5 text-positive" />
              <h3 className="text-sm">Loyalty is trending upward</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Sample monthly retention increased from 76% in June to 86% in November.
              </p>
            </div>
            <div className="border-t border-border pt-5">
              <Users className="mb-3 size-5 text-primary" />
              <h3 className="text-sm">September cohort stands out</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                88% of September’s sample cohort returned in their first month.
              </p>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
export function AtRiskPage(): ReactElement {
  const { search } = useDashboard();
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "At-risk customers", value: "1,488" },
          { label: "Revenue at risk", value: "$142,760" },
          { label: "High-risk customers", value: "624" },
        ].map((metric) => (
          <div className="panel p-5" key={metric.label}>
            <p className="text-xs text-muted-foreground">{metric.label}</p>
            <p className="mt-4 text-2xl font-semibold">{metric.value}</p>
            <p className="mt-3 text-[10px] text-muted-foreground">Sample metric · Jun–Nov 2026</p>
          </div>
        ))}
      </div>
      <CustomerTable atRisk globalSearch={search} />
    </div>
  );
}
export function CustomersPage(): ReactElement {
  const { search } = useDashboard();
  return <CustomerTable globalSearch={search} />;
}
function downloadReport(): void {
  downloadFile(
    new Blob(
      [
        "RETAIN — DEMO CUSTOMER INTELLIGENCE REPORT\nSample data only. Not actual business results.\nPeriod: June–November 2026\n\nTotal customers: 12,400\nRevenue: $1,245,580\nOrders: 38,642\nAt-risk customers: 1,488\nRetention: 86%\n\nSEGMENTS\n" +
          segments
            .map(
              (segment) =>
                `${segment.name}: ${String(segment.count)} customers, $${String(segment.revenue)} revenue`,
            )
            .join("\n"),
      ],
      { type: "text/plain" },
    ),
    "demo-customer-intelligence-report.txt",
  );
}

export function ReportsPage(): ReactElement {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h2 className="text-lg font-medium">Customer intelligence summary</h2>
          <p className="mt-2 text-xs text-muted-foreground">June–November 2026 · Demo report</p>
        </div>
        <Button onClick={downloadReport}>
          <Download />
          Download report
        </Button>
      </div>
      <MetricCards />
      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Segmentation summary" subtitle="Customer value across five sample segments">
          <div className="space-y-4 p-5">
            {segments.map((segment) => (
              <div
                key={segment.name}
                className="flex justify-between border-b border-border pb-3 text-xs"
              >
                <span>{segment.name}</span>
                <span className="text-muted-foreground">
                  {segment.count.toLocaleString()} customers · {String(segment.share)}%
                </span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Retention summary" subtitle="Key takeaways from the sample dataset">
          <div className="space-y-5 p-5 text-sm">
            <p>86% monthly customer retention</p>
            <p>64.2% repeat purchase rate</p>
            <p>1,488 customers in the at-risk segment</p>
            <p className="text-xs leading-6 text-muted-foreground">
              These figures illustrate the report format. They are not insights from uploaded
              customer data.
            </p>
          </div>
        </Panel>
      </div>
      <div className="panel flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-4">
          <FileChartColumn className="size-7 text-primary" />
          <div>
            <h3 className="text-sm">Customer data export</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              10 sample customer records · CSV format
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            exportCustomers(customers);
          }}
        >
          <Download />
          Export customer data
        </Button>
      </div>
    </div>
  );
}
