import { useEffect, useRef, useState } from "react";
import {
  STATUS_META,
  STATUS_ORDER,
  adminApi,
  formatDateTime,
  initials,
  whatsappHref,
} from "../../lib/admin";
import type { Booking, BookingStatus } from "../../lib/admin";

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line py-4">
      <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">{label}</dt>
      <dd className="mt-1.5 text-[15px] leading-snug text-ink">{value || "—"}</dd>
    </div>
  );
}

export function BookingDetail({
  booking,
  onClose,
  onUpdated,
  onDeleted,
}: {
  booking: Booking;
  onClose: () => void;
  onUpdated: (booking: Booking) => void;
  onDeleted: (id: string) => void;
}) {
  const [notes, setNotes] = useState(booking.notes || "");
  const [savingNotes, setSavingNotes] = useState(false);
  const [statusBusy, setStatusBusy] = useState<BookingStatus | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    setNotes(booking.notes || "");
    setConfirmingDelete(false);
    setError(null);
  }, [booking.id, booking.notes]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, []);

  const notesDirty = notes.trim() !== (booking.notes || "").trim();

  async function changeStatus(status: BookingStatus) {
    if (status === booking.status || statusBusy) return;
    setStatusBusy(status);
    setError(null);
    try {
      const { booking: updated } = await adminApi.updateBooking(booking.id, { status });
      onUpdated(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update the status.");
    } finally {
      setStatusBusy(null);
    }
  }

  async function saveNotes() {
    setSavingNotes(true);
    setError(null);
    try {
      const { booking: updated } = await adminApi.updateBooking(booking.id, {
        notes: notes.trim(),
      });
      onUpdated(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the note.");
    } finally {
      setSavingNotes(false);
    }
  }

  async function remove() {
    setDeleting(true);
    setError(null);
    try {
      await adminApi.deleteBooking(booking.id);
      onDeleted(booking.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete the booking.");
      setDeleting(false);
    }
  }

  const wa = whatsappHref(booking.phone);
  const activity = [...(booking.activity || [])].reverse();

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={`Booking ${booking.id}`}>
      <button
        type="button"
        aria-label="Close booking details"
        onClick={onClose}
        className="fade-in absolute inset-0 bg-espresso/40 backdrop-blur-[2px]"
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="drawer-in absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-paper shadow-[-30px_0_80px_-40px_rgba(33,29,22,0.45)] outline-none"
      >
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Booking {booking.id}</p>
            <h2 className="serif mt-1.5 truncate text-2xl font-light">{booking.name}</h2>
            <p className="mt-1 truncate text-sm text-muted">{booking.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-muted transition-colors hover:border-ink/40 hover:text-ink"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-4" aria-hidden>
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {/* Status control */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Status</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STATUS_ORDER.map((status) => {
                const active = status === booking.status;
                const busy = statusBusy === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => changeStatus(status)}
                    disabled={!!statusBusy || active}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.97] disabled:cursor-default ${
                      active
                        ? `${STATUS_META[status].dotSolid} border-transparent`
                        : "border-ink/15 text-muted hover:border-ink/40 hover:text-ink"
                    }`}
                  >
                    {!active ? <span className={`h-1.5 w-1.5 rounded-full ${STATUS_META[status].dot}`} /> : null}
                    {busy ? "Saving…" : STATUS_META[status].label}
                  </button>
                );
              })}
            </div>
          </div>

          {error ? (
            <p role="alert" className="mt-4 border-l-2 border-err bg-err/[0.06] px-3 py-2 text-sm text-err">
              {error}
            </p>
          ) : null}

          {/* Contact */}
          <div className="mt-7 rounded-2xl border border-line bg-tint/50 p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clay/10 text-sm font-medium text-clay">
                {initials(booking.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">{booking.name}</p>
                <p className="text-[11px] uppercase tracking-[0.15em] text-muted">
                  Received {formatDateTime(booking.createdAt)}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <a
                href={`mailto:${booking.email}`}
                className="flex items-center gap-2 rounded-lg bg-paper/70 px-3 py-2 text-[13px] text-ink transition-colors hover:bg-paper"
              >
                <span className="text-muted">Email</span>
                <span className="truncate">{booking.email}</span>
              </a>
              {booking.phone ? (
                <a
                  href={`tel:${booking.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 rounded-lg bg-paper/70 px-3 py-2 text-[13px] text-ink transition-colors hover:bg-paper"
                >
                  <span className="text-muted">Call</span>
                  <span className="truncate">{booking.phone}</span>
                </a>
              ) : null}
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-ink px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-clay"
                >
                  Message on WhatsApp
                </a>
              ) : null}
            </div>
          </div>

          {/* Brief */}
          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">The brief</p>
            <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-ink">
              {booking.message}
            </p>
          </div>

          <dl className="mt-6">
            <Fact label="Occasion" value={booking.occasion} />
            <Fact label="Date / season" value={booking.date} />
            <Fact label="Guests" value={booking.guests} />
            <Fact label="Location" value={booking.location} />
            <Fact label="Budget" value={booking.budget} />
            <Fact label="Services" value={booking.services.join(", ")} />
            <Fact label="Source" value={booking.source} />
          </dl>

          {/* Internal notes */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Internal notes</p>
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted">Private</span>
            </div>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
              placeholder="Next steps, quoted figures, who is following up…"
              className="mt-3 w-full resize-none rounded-xl border border-line bg-white/60 px-4 py-3 text-[14px] leading-relaxed text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-bronze"
            />
            <div className="mt-2 flex items-center justify-end gap-3">
              {notesDirty ? (
                <button
                  type="button"
                  onClick={() => setNotes(booking.notes || "")}
                  className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                >
                  Reset
                </button>
              ) : null}
              <button
                type="button"
                onClick={saveNotes}
                disabled={!notesDirty || savingNotes}
                className="rounded-full bg-ink px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-[background-color,opacity] duration-200 hover:bg-clay disabled:opacity-40"
              >
                {savingNotes ? "Saving…" : "Save note"}
              </button>
            </div>
          </div>

          {/* Activity */}
          <div className="mt-9">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Activity</p>
            <ol className="mt-4 space-y-4">
              {activity.map((entry, index) => (
                <li key={`${entry.at}-${index}`} className="flex gap-3">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${index === 0 ? "bg-clay" : "bg-line"}`} />
                  <div className="min-w-0">
                    <p className="text-[13px] leading-snug text-ink">{entry.action}</p>
                    <p className="text-[11px] text-muted">
                      {entry.by} · {formatDateTime(entry.at)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Danger zone */}
          <div className="mt-10 border-t border-line pt-6">
            {confirmingDelete ? (
              <div className="rounded-xl border border-err/30 bg-err/[0.05] p-4">
                <p className="text-sm text-ink">
                  Delete booking <strong>{booking.id}</strong>? This cannot be undone.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={remove}
                    disabled={deleting}
                    className="rounded-full bg-err px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {deleting ? "Deleting…" : "Yes, delete"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingDelete(false)}
                    disabled={deleting}
                    className="rounded-full border border-ink/20 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                  >
                    Keep it
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted underline underline-offset-4 transition-colors hover:text-err"
              >
                Delete booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
