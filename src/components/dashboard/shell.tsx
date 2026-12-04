import { useState, useEffect, createContext, useContext } from "react";
import type { ReactElement, ReactNode } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  Layers,
  LayoutDashboard,
  Users,
  ChartNoAxesCombined,
  HeartPulse,
  ShieldAlert,
  ContactRound,
  FileChartColumn,
  Search,
  Bell,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  Upload,
  ArrowUpRight,
  CircleHelp,
  FlaskConical,
  X,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { UploadDialog } from "@/components/dashboard/upload";

const navItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Customer Segmentation", path: "/segmentation", icon: Users },
  { name: "RFM Analysis", path: "/rfm", icon: ChartNoAxesCombined },
  { name: "Retention Analytics", path: "/retention", icon: HeartPulse },
  { name: "At-Risk Customers", path: "/at-risk", icon: ShieldAlert },
  { name: "Customer Explorer", path: "/customers", icon: ContactRound },
  { name: "Reports", path: "/reports", icon: FileChartColumn },
];
const DashboardContext = createContext({ search: "", period: "6" });
export function useDashboard(): { search: string; period: string } {
  return useContext(DashboardContext);
}
export function DashboardShell({ children }: { children: ReactNode }): ReactElement {
  const navigate = useNavigate();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    setCollapsed(window.matchMedia("(max-width: 767px)").matches);
  }, []);
  const [upload, setUpload] = useState(false);
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("6");
  const [notifications, setNotifications] = useState(false);
  const [profile, setProfile] = useState(false);
  const [help, setHelp] = useState(false);
  const current = navItems.find((item) => item.path === path)?.name ?? "Overview";
  return (
    <DashboardContext value={{ search, period }}>
      <div className="min-h-screen">
        <aside
          className={`app-sidebar fixed inset-y-0 flex flex-col border-r border-border bg-surface ${collapsed ? "collapsed" : ""}`}
        >
          <Link to="/" className="flex h-[78px] shrink-0 items-center gap-3 px-6">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary">
              <Layers className="size-5 text-primary-foreground" />
            </div>
            {collapsed ? null : (
              <span className="text-xl font-semibold">
                retain<span className="text-primary">.</span>
              </span>
            )}
          </Link>
          <div className="px-3">
            <div className="mb-7 flex h-12 items-center gap-2 rounded-md border border-border px-3">
              <div className="flex size-6 shrink-0 items-center justify-center rounded bg-secondary text-xs">
                A
              </div>
              {collapsed ? null : (
                <>
                  <span className="flex-1 text-xs">Acme workspace</span>
                  <ChevronDown className="size-3 text-muted-foreground" />
                </>
              )}
            </div>
            {collapsed ? null : (
              <p className="mb-3 px-3 text-[9px] font-medium uppercase tracking-[1.4px] text-muted-foreground">
                Workspace
              </p>
            )}
            <nav className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  title={item.name}
                  className={`nav-item ${path === item.path ? "active" : ""}`}
                >
                  <item.icon className="size-4 shrink-0" />
                  {collapsed ? null : (
                    <>
                      <span className="flex-1 whitespace-nowrap">{item.name}</span>
                      {item.path === "/at-risk" ? (
                        <span className="rounded bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">
                          1.4k
                        </span>
                      ) : null}
                    </>
                  )}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-auto px-3 pb-4">
            {collapsed ? null : (
              <div className="mb-5 border-t border-border px-3 pt-5">
                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Demo workspace
                </div>
                <p className="text-[11px] leading-5 text-muted-foreground">
                  Explore your customer intelligence.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full"
                  onClick={() => {
                    setUpload(true);
                  }}
                >
                  <Upload />
                  Connect your data
                  <ArrowUpRight className="size-3" />
                </Button>
              </div>
            )}
            <Button
              variant="ghost"
              className="mb-4 w-full justify-start text-xs text-muted-foreground"
              title="Help"
              onClick={() => {
                setHelp(!help);
              }}
            >
              <CircleHelp />
              {collapsed ? null : "Help & resources"}
            </Button>
            {help ? (
              <p className="mb-3 px-3 text-xs leading-5 text-muted-foreground">
                This is a demo workspace. Uploads require your Python analytics service. Contact
                your workspace administrator for access.
              </p>
            ) : null}
            <div className="flex items-center gap-3 border-t border-border px-2 pt-4">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs">
                JD
              </div>
              {collapsed ? null : (
                <div>
                  <p className="text-xs font-medium">Jamie Davis</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">Demo account</p>
                </div>
              )}
            </div>
          </div>
        </aside>
        <div className={`app-main min-w-0 ${collapsed ? "collapsed" : ""}`}>
          <header className="flex h-[70px] items-center justify-between gap-4 border-b border-border px-5 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle sidebar"
                className="size-7 text-muted-foreground"
                onClick={() => {
                  setCollapsed(!collapsed);
                }}
              >
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
              </Button>
              <span className="truncate text-xs text-muted-foreground">
                Workspace <span className="mx-3 text-border">/</span>
                <span className="text-foreground">{current}</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-2 size-3.5 text-muted-foreground" />
                <input
                  aria-label="Search workspace customers"
                  className="control h-8 w-52 border-transparent bg-surface pl-9"
                  placeholder="Search customers…"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      void navigate({ to: "/customers" });
                    }
                  }}
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                  }}
                />
              </div>
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Notifications"
                  className="size-8 text-muted-foreground"
                  onClick={() => {
                    setNotifications(!notifications);
                  }}
                >
                  <Bell className="size-4" />
                  <span className="absolute right-2 top-1.5 size-1 rounded-full bg-primary" />
                </Button>
                {notifications ? (
                  <div className="absolute right-0 top-11 z-30 w-64 rounded-md border border-border bg-popover p-4">
                    <h3 className="text-sm font-medium">Notifications</h3>
                    <p className="mt-3 flex gap-2 text-xs leading-5 text-muted-foreground">
                      <Check className="size-4 shrink-0 text-positive" />
                      Your demo workspace is ready.
                    </p>
                  </div>
                ) : null}
              </div>
              <div className="h-5 border-l border-border" />
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Profile menu"
                  onClick={() => {
                    setProfile(!profile);
                  }}
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-[10px]">
                    JD
                  </span>
                  <ChevronDown className="size-3" />
                </Button>
                {profile ? (
                  <div className="absolute right-0 top-11 z-30 w-52 rounded-md border border-border bg-popover p-4">
                    <p className="text-sm">Jamie Davis</p>
                    <p className="mt-1 text-xs text-muted-foreground">Demo account · Acme</p>
                    <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
                      No account is connected.
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-[1600px] px-5 pb-8 pt-7 lg:px-8">
            <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-[26px] font-semibold">{current}</h1>
                  <span className="badge border border-border">
                    <FlaskConical className="size-3" />
                    Demo data
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {current === "Overview"
                    ? "A complete picture of your customers, value, and growth."
                    : current === "Customer Segmentation"
                      ? "Understand the customers behind your revenue."
                      : current === "Retention Analytics"
                        ? "Track customer loyalty, one cohort at a time."
                        : current === "At-Risk Customers"
                          ? "Spot the signals. Reconnect before they leave."
                          : current === "RFM Analysis"
                            ? "Understand purchase behavior and customer value."
                            : current === "Reports"
                              ? "Your customer intelligence, ready to share."
                              : "Get to know every customer in your workspace."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {path === "/" || path === "/retention" ? (
                  <select
                    aria-label="Date range"
                    className="control"
                    value={period}
                    onChange={(event) => {
                      setPeriod(event.target.value);
                    }}
                  >
                    <option value="6">Chart range: Jun–Nov 2026</option>
                    <option value="3">Chart range: Sep–Nov 2026</option>
                    <option value="1">Chart range: November 2026</option>
                  </select>
                ) : null}
                <Button
                  size="sm"
                  className="h-9"
                  onClick={() => {
                    setUpload(true);
                  }}
                >
                  <Upload />
                  Upload data
                </Button>
              </div>
            </div>
            <div className="mb-6 flex items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-3">
              <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground">
                <FlaskConical className="size-4 shrink-0 text-primary" />
                <span>
                  You’re viewing sample data. Connect your data to unlock your customer insights.
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="hidden h-5 shrink-0 text-[11px] md:flex"
                onClick={() => {
                  setUpload(true);
                }}
              >
                Connect data
                <ArrowUpRight className="size-3" />
              </Button>
            </div>
            {children}
            <footer className="mt-7 flex justify-between text-[10px] text-muted-foreground">
              <span>Sample dataset · Updated Nov 30, 2026</span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-primary" />
                Demo mode
              </span>
            </footer>
          </main>
        </div>
        {collapsed ? null : (
          <Button
            variant="ghost"
            size="icon"
            className="fixed right-3 top-3 z-50 md:hidden"
            aria-label="Close sidebar"
            onClick={() => {
              setCollapsed(true);
            }}
          >
            <X />
          </Button>
        )}
        <UploadDialog open={upload} onOpenChange={setUpload} />
      </div>
    </DashboardContext>
  );
}
