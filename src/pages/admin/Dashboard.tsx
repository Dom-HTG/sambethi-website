import { useCallback, useEffect, useMemo, useState } from "react";
import { LogoMark, Wordmark } from "../../components/Logo";
import {
  ApiError,
  STATUS_META,
  STATUS_ORDER,
  adminApi,
  formatDate,
  initials,
  relativeTime,
  statusLabel,
  toCsv,
} from "../../lib/admin";
import type { Booking, BookingStatus, SessionUser, Stats } from "../../lib/admin";
import { BookingDetail } from "./BookingDetail";

type StatusFilter = "all" | BookingStatus;
type SortKey = "newest" | "oldest" | "name" | "updated";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "updated", label: "Recently updated" },
  { value: "name", label: "Client name" },
];

function Icon({ name, className = "" }: { name: "search" | "download" | "refresh" | "logout" | "arrow"; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };
  switch (name) {
    case "search":
      return (
        <svg viewBox="0 0 20 20" {...common}>
          <circle cx="9" cy="9" r="5.5" />
          <path d="m13.5 13.5 3.5 3.5" />
        </svg>
      );
    case "download":
      return (
        <svg viewBox="0 0 20 20" {...common}>
          <path d="M10 3v9m0 0 3.2-3.2M10 12 6.8 8.8M4 15.5h12" />
        </svg>
      );
    case "refresh":
      return (
        <svg viewBox="0 0 20 20" {...common}>
          <path d="M16 10a6 6 0 1 1-1.8-4.3M16 3.5V7h-3.5" />
        </svg>
      );
    case "logout":
      return (
        <svg viewBox="0 0 20 20" {...common}>
          <path d="M8 4H4.5A1.5 1.5 0 0 0 3 5.5v9A1.5 1.5 0 0 0 4.5 16H8M12.5 6.5 16 10l-3.5 3.5M16 10H8" />
        </svg>
      );
    case "arrow":
      return (
        <svg viewBox="0 0 16 16" {...common}>
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      );
  }
}

function StatCard({ label, value, note, accent = false }: { label: string; value: number | string; note: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-colors ${
        accent ? "border-transparent bg-espresso text-bone" : "border-line bg-paper"
      }`}
    >
      <p className={`text-[10px] uppercase tracking-[0.2em] ${accent ? "text-bone-muted" : "text-muted"}`}>{label}</p>
      <p className={`serif mt-3 text-[2.4rem] font-light leading-none tracking-[-0.02em] ${accent ? "text-bone" : "text-ink"}`}>
        {value}
      </p>
      <p className={`mt-2 text-[11px] ${accent ? "text-bone-muted" : "text-muted"}`}>{note}</p>
    </div>
  );
}

export function Dashboard({
  user,
  onLogout,
  onUnauthorized,
}: {
  user: SessionUser;
  onLogout: () => void;
  onUnauthorized: () => void;
}) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortKey>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);

  const load = useCallback(
    async (options?: { silent?: boolean }) => {
      if (options?.silent) setRefreshing(true);
      else setLoading(true);
      setLoadError(null);
      try {
        const [list, freshStats] = await Promise.all([
          adminApi.listBookings(),
          adminApi.stats(),
        ]);
        setBookings(list.bookings);
        setStats(freshStats);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          onUnauthorized();
          return;
        }
        setLoadError(error instanceof Error ? error.message : "Could not load bookings.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [onUnauthorized],
  );

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: bookings.length };
    for (const status of STATUS_ORDER) map[status] = 0;
    for (const booking of bookings) {
      map[booking.status] = (map[booking.status] || 0) + 1;
    }
    return map;
  }, [bookings]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let items = bookings.filter((booking) => {
      if (statusFilter !== "all" && booking.status !== statusFilter) return false;
      if (!needle) return true;
      const haystack = [
        booking.id,
        booking.name,
        booking.email,
        booking.phone,
        booking.occasion,
        booking.location,
        booking.services.join(" "),
        booking.message,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });

    items = [...items].sort((a, b) => {
      switch (sort) {
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "name":
          return a.name.localeCompare(b.name);
        case "updated":
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case "newest":
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
    return items;
  }, [bookings, query, statusFilter, sort]);

  const selected = selectedId ? bookings.find((booking) => booking.id === selectedId) ?? null : null;

  function handleUpdated(updated: Booking) {
    setBookings((current) => current.map((booking) => (booking.id === updated.id ? updated : booking)));
    setToast("Booking updated");
    void load({ silent: true });
  }

  function handleDeleted(id: string) {
    setBookings((current) => current.filter((booking) => booking.id !== id));
    setSelectedId(null);
    setToast("Booking deleted");
    void load({ silent: true });
  }

  async function logout() {
    try {
      await adminApi.logout();
    } catch {
      /* ignore — clear locally regardless */
    }
    onLogout();
  }

  function exportCsv() {
    if (visible.length === 0) return;
    const blob = new Blob([toCsv(visible)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `sambethi-bookings-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setToast(`Exported ${visible.length} booking${visible.length === 1 ? "" : "s"}`);
  }

  const filters: { value: StatusFilter; label: string }[] = [
    { value: "all", label: "All" },
    ...STATUS_ORDER.map((status) => ({ value: status as StatusFilter, label: statusLabel(status) })),
  ];

  return (
    <div className="flex min-h-screen bg-[#f4efe4] text-ink">
      {/* ————— Sidebar (desktop) ————— */}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col justify-between bg-espresso px-5 py-6 text-bone lg:flex">
        <div>
          <a href="/" className="flex items-center gap-3 px-2">
            <LogoMark className="h-9 w-9" />
            <Wordmark onDark />
          </a>
          <p className="mt-1.5 px-2 text-[9px] uppercase tracking-[0.24em] text-bone-muted">Central desk</p>

          <nav aria-label="Filter bookings" className="mt-9">
            <p className="px-2 text-[9px] uppercase tracking-[0.24em] text-bone-muted">Bookings</p>
            <ul className="mt-3 space-y-1">
              {filters.map((filter) => {
                const active = statusFilter === filter.value;
                return (
                  <li key={filter.value}>
                    <button
                      type="button"
                      onClick={() => {
                        setStatusFilter(filter.value);
                        setNavOpen(false);
                      }}
                      aria-current={active ? "page" : undefined}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[13px] transition-colors ${
                        active ? "bg-bone/10 text-bone" : "text-bone-muted hover:bg-bone/[0.06] hover:text-bone"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {filter.value !== "all" ? (
                          <span className={`h-1.5 w-1.5 rounded-full ${STATUS_META[filter.value].dot}`} />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-bone/40" />
                        )}
                        {filter.label}
                      </span>
                      <span className={`tabular-nums text-[11px] ${active ? "text-bone" : "text-bone-muted"}`}>
                        {counts[filter.value] ?? 0}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="border-t border-bone/10 pt-4">
          <div className="flex items-center gap-3 px-1">
            {user.picture ? (
              <img src={user.picture} alt="" className="h-9 w-9 rounded-full" referrerPolicy="no-referrer" />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay/20 text-[12px] font-medium text-clay">
                {initials(user.name)}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] text-bone">{user.name}</p>
              <p className="truncate text-[11px] text-bone-muted">{user.email}</p>
            </div>
          </div>
          {user.demo ? (
            <p className="mt-3 rounded-md bg-clay/15 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-clay">
              Demo session
            </p>
          ) : null}
          <button
            type="button"
            onClick={logout}
            className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-bone-muted transition-colors hover:bg-bone/[0.06] hover:text-bone"
          >
            <Icon name="logout" className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* ————— Main ————— */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-4 lg:hidden">
          <a href="/" className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-8" />
            <Wordmark />
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNavOpen((value) => !value)}
              className="rounded-full border border-ink/15 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted"
            >
              {statusFilter === "all" ? "All" : statusLabel(statusFilter)}
            </button>
            <button
              type="button"
              onClick={logout}
              aria-label="Sign out"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-muted"
            >
              <Icon name="logout" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {navOpen ? (
          <div className="border-b border-line bg-paper px-5 py-3 lg:hidden">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setStatusFilter(filter.value);
                    setNavOpen(false);
                  }}
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] ${
                    statusFilter === filter.value
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 text-muted"
                  }`}
                >
                  {filter.label} · {counts[filter.value] ?? 0}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mx-auto w-full max-w-[1180px] flex-1 px-5 pb-16 pt-8 sm:px-8 lg:px-10 lg:pt-10">
          {/* Header */}
          <header className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-clay">Bookings</p>
              <h1 className="serif mt-2 text-[clamp(2rem,3.4vw,2.9rem)] font-light leading-none tracking-[-0.015em]">
                The central desk
              </h1>
              <p className="mt-2.5 text-[13px] text-muted">
                {stats
                  ? `${stats.total} request${stats.total === 1 ? "" : "s"} · ${stats.awaitingReply} awaiting reply${
                      stats.lastUpdated ? ` · updated ${relativeTime(stats.lastUpdated)}` : ""
                    }`
                  : "Loading the latest activity…"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => load({ silent: true })}
                disabled={refreshing || loading}
                className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:border-ink/40 hover:text-ink disabled:opacity-50"
              >
                <Icon name="refresh" className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button
                type="button"
                onClick={exportCsv}
                disabled={visible.length === 0}
                className="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-clay disabled:opacity-40"
              >
                <Icon name="download" className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
            </div>
          </header>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label="Awaiting reply"
              value={stats?.awaitingReply ?? counts.new ?? 0}
              note="New enquiries in the inbox"
              accent
            />
            <StatCard
              label="Confirmed"
              value={stats?.byStatus.confirmed ?? counts.confirmed ?? 0}
              note="Dates locked in the diary"
            />
            <StatCard
              label="This week"
              value={stats?.newThisWeek ?? 0}
              note="Requests received in 7 days"
            />
            <StatCard
              label="All requests"
              value={stats?.total ?? bookings.length}
              note="Since the desk opened"
            />
          </div>

          {/* Toolbar */}
          <div className="mt-9 flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, email, occasion…"
                aria-label="Search bookings"
                className="w-full rounded-full border border-line bg-paper py-2.5 pl-11 pr-4 text-[13px] text-ink outline-none transition-colors placeholder:text-muted/80 focus:border-bronze"
              />
            </div>
            <div className="flex items-center gap-3">
              <label htmlFor="sort" className="text-[10px] uppercase tracking-[0.18em] text-muted">
                Sort
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="rounded-full border border-line bg-paper px-3 py-2 text-[12px] text-ink outline-none focus:border-bronze"
              >
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-muted">
            {visible.length} booking{visible.length === 1 ? "" : "s"}
            {statusFilter !== "all" ? ` · ${statusLabel(statusFilter)}` : ""}
            {query ? ` · “${query}”` : ""}
          </p>

          {/* Content */}
          {loadError ? (
            <div className="mt-8 rounded-2xl border border-err/25 bg-err/[0.05] p-6">
              <p className="text-sm text-err">{loadError}</p>
              <button
                type="button"
                onClick={() => load()}
                className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink underline underline-offset-4"
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <div className="mt-6 space-y-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-[74px] animate-pulse rounded-xl border border-line bg-paper/70" />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-line bg-paper/60 px-6 py-16 text-center">
              <p className="serif text-2xl font-light text-ink">Nothing here yet.</p>
              <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
                {query || statusFilter !== "all"
                  ? "No bookings match this view. Try a different search or filter."
                  : "New booking requests from the website will appear here."}
              </p>
              {query || statusFilter !== "all" ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setStatusFilter("all");
                  }}
                  className="mt-5 text-[11px] font-medium uppercase tracking-[0.18em] text-ink underline underline-offset-4"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="mt-5 hidden overflow-hidden rounded-2xl border border-line bg-paper md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-line text-[10px] uppercase tracking-[0.16em] text-muted">
                      <th scope="col" className="px-5 py-3.5 font-medium">Client</th>
                      <th scope="col" className="px-5 py-3.5 font-medium">Occasion</th>
                      <th scope="col" className="px-5 py-3.5 font-medium">Date</th>
                      <th scope="col" className="px-5 py-3.5 font-medium">Status</th>
                      <th scope="col" className="px-5 py-3.5 font-medium">Received</th>
                      <th scope="col" className="w-10 px-3 py-3.5">
                        <span className="sr-only">Open</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((booking) => {
                      const meta = STATUS_META[booking.status];
                      return (
                        <tr
                          key={booking.id}
                          tabIndex={0}
                          role="button"
                          onClick={() => setSelectedId(booking.id)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setSelectedId(booking.id);
                            }
                          }}
                          className={`group cursor-pointer border-b border-line/70 transition-colors last:border-0 hover:bg-tint/60 focus:bg-tint/60 focus:outline-none ${
                            selectedId === booking.id ? "bg-tint/70" : ""
                          }`}
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-clay/10 text-[11px] font-medium text-clay">
                                {initials(booking.name)}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[14px] font-medium text-ink">{booking.name}</p>
                                <p className="truncate text-[12px] text-muted">{booking.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="max-w-[220px] px-5 py-4">
                            <p className="truncate text-[13px] text-ink">{booking.occasion}</p>
                            <p className="truncate text-[11px] text-muted">
                              {booking.services.length ? booking.services.join(" · ") : "—"}
                            </p>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-[13px] text-ink">
                            {booking.date || "Flexible"}
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] ${meta.badge}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                              {meta.label}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-[12px] text-muted">
                            <span title={formatDate(booking.createdAt)}>{relativeTime(booking.createdAt)}</span>
                          </td>
                          <td className="px-3 py-4 text-muted">
                            <Icon
                              name="arrow"
                              className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <ul className="mt-5 space-y-3 md:hidden">
                {visible.map((booking) => {
                  const meta = STATUS_META[booking.status];
                  return (
                    <li key={booking.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(booking.id)}
                        className="w-full rounded-xl border border-line bg-paper p-4 text-left transition-colors active:bg-tint/60"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-medium text-ink">{booking.name}</p>
                            <p className="truncate text-[12px] text-muted">{booking.occasion}</p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.1em] ${meta.badge}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                          <span>{booking.date || "Flexible"}</span>
                          <span>{relativeTime(booking.createdAt)}</span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>

      {selected ? (
        <BookingDetail
          booking={selected}
          onClose={() => setSelectedId(null)}
          onUpdated={handleUpdated}
          onDeleted={handleDeleted}
        />
      ) : null}

      {toast ? (
        <div
          role="status"
          className="fade-in fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full bg-espresso px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-bone shadow-lg"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
