import { useState } from "react";
import type { ReactElement } from "react";
import { Search, ArrowDownUp, Download, ArrowUpRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import { customers } from "@/data/demo";
import { exportCustomers } from "@/services/analytics";
import type { Customer } from "@/types/analytics";

export function SegmentBadge({ name }: { name: string }): ReactElement {
  const variant =
    name === "Champions"
      ? "badge-champion"
      : name === "Loyal Customers"
        ? "badge-loyal"
        : name === "At Risk"
          ? "badge-risk"
          : "";
  return (
    <span className={`badge ${variant}`}>
      <span className="size-1 rounded-full bg-current" />
      {name}
    </span>
  );
}
export function CustomerTable({
  atRisk = false,
  compact = false,
  globalSearch = "",
}: {
  atRisk?: boolean;
  compact?: boolean;
  globalSearch?: string;
}): ReactElement {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState<"spend" | "recency" | "frequency" | "id">("id");
  const [ascending, setAscending] = useState(true);
  const [selected, setSelected] = useState<Customer | null>(null);
  const query = `${search} ${globalSearch}`.trim().toLowerCase();
  const rows = customers
    .filter(
      (customer) =>
        (!atRisk || customer.segment === "At Risk") &&
        (filter === "All" || (atRisk ? customer.risk : customer.segment) === filter) &&
        `${customer.id} ${customer.name} ${customer.email}`.toLowerCase().includes(query),
    )
    .toSorted((a, b) => {
      const value = sort === "id" ? a.id.localeCompare(b.id) : a[sort] - b[sort];
      return ascending ? value : -value;
    });
  function changeSort(key: "spend" | "recency" | "frequency" | "id"): void {
    setSort(key);
    setAscending(sort === key ? !ascending : false);
  }
  return (
    <>
      <div className="panel">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h2 className="text-sm font-medium">
              {compact
                ? "Recent customer activity"
                : atRisk
                  ? "Customers needing attention"
                  : "All customers"}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {compact
                ? "Latest purchases across your customer base"
                : `${String(rows.length)} customers in the demo dataset`}
            </p>
          </div>
          {compact ? (
            <span className="badge">Sample activity</span>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                exportCustomers(rows);
              }}
            >
              <Download />
              Export CSV
            </Button>
          )}
        </div>
        {compact ? null : (
          <div className="flex flex-wrap items-center gap-3 px-5 pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
              <input
                aria-label="Search customers"
                className="control w-60 pl-9"
                placeholder="Search name or customer ID…"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                }}
              />
            </div>
            <select
              aria-label={atRisk ? "Filter by risk" : "Filter by segment"}
              className="control"
              value={filter}
              onChange={(event) => {
                setFilter(event.target.value);
              }}
            >
              <option value="All">{atRisk ? "All risk levels" : "All segments"}</option>
              {(atRisk
                ? ["High", "Medium", "Low"]
                : ["Champions", "Loyal Customers", "Potential Loyalists", "At Risk", "Others"]
              ).map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </div>
        )}
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-3 h-5 px-3 text-xs"
                    onClick={() => {
                      changeSort("id");
                    }}
                  >
                    Customer <ArrowDownUp className="size-3" />
                  </Button>
                </th>
                <th>{atRisk ? "Recency" : "Segment"}</th>
                <th>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-3 h-5 px-3 text-xs"
                    onClick={() => {
                      changeSort("spend");
                    }}
                  >
                    {atRisk ? "Monetary value" : "Total spend"}
                    <ArrowDownUp className="size-3" />
                  </Button>
                </th>
                <th>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-3 h-5 px-3 text-xs"
                    onClick={() => {
                      changeSort("frequency");
                    }}
                  >
                    Orders
                    <ArrowDownUp className="size-3" />
                  </Button>
                </th>
                <th>{atRisk ? "Risk level" : "Last purchase"}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, compact ? 5 : rows.length).map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] text-muted-foreground">
                        {customer.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-medium">{customer.name}</div>
                        <div className="mt-1 text-[10px] text-muted-foreground">{customer.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {atRisk ? (
                      `${String(customer.recency)} days`
                    ) : (
                      <SegmentBadge name={customer.segment} />
                    )}
                  </td>
                  <td>${customer.spend.toLocaleString()}.00</td>
                  <td>{customer.frequency}</td>
                  <td>
                    {atRisk ? (
                      <span className={`badge risk-${customer.risk.toLowerCase()}`}>
                        {customer.risk} risk
                      </span>
                    ) : (
                      <span className="text-muted-foreground">
                        {new Date(`${customer.lastPurchase}T12:00:00`).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </td>
                  <td>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-6 text-muted-foreground"
                      aria-label={`View ${customer.name}`}
                      onClick={() => {
                        setSelected(customer);
                      }}
                    >
                      <ArrowUpRight className="size-3.5" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 ? (
          <div className="p-12 text-center">
            <Users className="mx-auto mb-3 size-6 text-muted-foreground" />
            <p className="text-sm">No customers found</p>
            <p className="mt-2 text-xs text-muted-foreground">Try a different name or filter.</p>
          </div>
        ) : null}
        <div className="flex justify-between border-t border-border px-5 py-3 text-[10px] text-muted-foreground">
          <span>
            Showing {String(Math.min(rows.length, compact ? 5 : rows.length))} of{" "}
            {String(rows.length)} sample customers
          </span>
          <span>Demo data</span>
        </div>
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelected(null);
          }
        }}
      >
        <DialogContent>
          {selected === null ? null : (
            <>
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>
                  {selected.id} · {selected.email}
                </DialogDescription>
              </DialogHeader>
              <div>
                <SegmentBadge name={selected.segment} />
              </div>
              <div className="grid grid-cols-3 gap-4 border-y border-border py-5">
                {[
                  { label: "Recency", value: `${String(selected.recency)} days` },
                  { label: "Frequency", value: `${String(selected.frequency)} orders` },
                  { label: "Monetary", value: `$${selected.spend.toLocaleString()}` },
                ].map((metric) => (
                  <div key={metric.label}>
                    <p className="text-xs text-muted-foreground">{metric.label}</p>
                    <p className="mt-2 text-lg font-medium">{metric.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">RFM score</span>
                <strong>{selected.rfm}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Risk level</span>
                <span className={`badge risk-${selected.risk.toLowerCase()}`}>{selected.risk}</span>
              </div>
              <p className="text-xs text-muted-foreground">Sample customer · Demo data</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
