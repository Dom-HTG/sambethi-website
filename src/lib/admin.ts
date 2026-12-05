export type BookingStatus =
  | "new"
  | "contacted"
  | "confirmed"
  | "completed"
  | "cancelled";

export type ActivityEntry = {
  at: string;
  by: string;
  action: string;
};

export type Booking = {
  id: string;
  status: BookingStatus;
  occasion: string;
  date: string;
  guests: string;
  location: string;
  services: string[];
  budget: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  notes: string;
  source: string;
  createdAt: string;
  updatedAt: string;
  activity: ActivityEntry[];
};

export type SessionUser = {
  sub: string;
  email: string;
  name: string;
  picture: string;
  demo: boolean;
};

export type SessionResponse = {
  user: SessionUser | null;
  googleConfigured: boolean;
  demoAuthEnabled: boolean;
};

export type Stats = {
  total: number;
  byStatus: Record<BookingStatus, number>;
  newThisWeek: number;
  awaitingReply: number;
  lastUpdated: string | null;
};

export class ApiError extends Error {
  status: number;
  payload: unknown;

  constructor(message: string, status: number, payload: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    ...init,
  });

  const text = await response.text();
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  let data: unknown = null;
  if (text && isJson) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    if (
      data &&
      typeof data === "object" &&
      "error" in data &&
      typeof (data as { error: unknown }).error === "string"
    ) {
      message = (data as { error: string }).error;
    }
    throw new ApiError(message, response.status, data);
  }

  if (!isJson) {
    throw new ApiError(
      "The admin API is not reachable at /api. Start it with `npm run dev`, or run `npm run build` then `npm start` (or `npm run preview`). A plain static file server cannot serve the backend.",
      response.status,
      null,
    );
  }

  return data as T;
}

export const adminApi = {
  session: () => request<SessionResponse>("/api/auth/session"),
  loginDemo: () =>
    request<{ user: SessionUser }>("/api/auth/dev-login", { method: "POST" }),
  logout: () => request<{ ok: true }>("/api/auth/logout", { method: "POST" }),
  listBookings: () =>
    request<{ bookings: Booking[]; total: number }>("/api/bookings"),
  stats: () => request<Stats>("/api/stats"),
  updateBooking: (
    id: string,
    patch: Partial<Pick<Booking, "status" | "notes" | "occasion" | "date" | "guests" | "location" | "budget" | "name" | "email" | "phone" | "message" | "services">>,
  ) =>
    request<{ booking: Booking }>(`/api/bookings/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    }),
  deleteBooking: (id: string) =>
    request<{ ok: true }>(`/api/bookings/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};

export const STATUS_META: Record<
  BookingStatus,
  { label: string; badge: string; dot: string; dotSolid: string }
> = {
  new: {
    label: "New",
    badge: "border-clay/30 bg-clay/10 text-clay",
    dot: "bg-clay",
    dotSolid: "bg-clay text-paper",
  },
  contacted: {
    label: "Contacted",
    badge: "border-bronze/30 bg-bronze/10 text-bronze-deep",
    dot: "bg-bronze",
    dotSolid: "bg-bronze text-paper",
  },
  confirmed: {
    label: "Confirmed",
    badge: "border-emerald-700/25 bg-emerald-700/10 text-emerald-800",
    dot: "bg-emerald-700",
    dotSolid: "bg-emerald-700 text-paper",
  },
  completed: {
    label: "Completed",
    badge: "border-ink/20 bg-ink/[0.06] text-ink",
    dot: "bg-ink/60",
    dotSolid: "bg-ink text-paper",
  },
  cancelled: {
    label: "Cancelled",
    badge: "border-err/25 bg-err/10 text-err",
    dot: "bg-err",
    dotSolid: "bg-err text-paper",
  },
};

export const STATUS_ORDER: BookingStatus[] = [
  "new",
  "contacted",
  "confirmed",
  "completed",
  "cancelled",
];

export function statusLabel(status: string): string {
  return STATUS_META[status as BookingStatus]?.label ?? status;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const dateTimeFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDate(iso: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return dateFmt.format(date);
}

export function formatDateTime(iso: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return dateTimeFmt.format(date);
}

export function relativeTime(iso: string): string {
  const date = new Date(iso).getTime();
  if (Number.isNaN(date)) return "";
  const diff = Date.now() - date;
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.round(days / 7);
  if (weeks < 5) return `${weeks}w ago`;
  return formatDate(iso);
}

export function whatsappHref(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (!digits) return "";
  const normalized = digits.startsWith("0")
    ? `234${digits.slice(1)}`
    : digits;
  return `https://wa.me/${normalized}`;
}

export function toCsv(bookings: Booking[]): string {
  const headers = [
    "Reference",
    "Status",
    "Client",
    "Email",
    "Phone",
    "Occasion",
    "Date",
    "Guests",
    "Location",
    "Services",
    "Budget",
    "Received",
    "Message",
    "Internal notes",
  ];
  const escape = (value: string) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const rows = bookings.map((booking) =>
    [
      booking.id,
      statusLabel(booking.status),
      booking.name,
      booking.email,
      booking.phone,
      booking.occasion,
      booking.date,
      booking.guests,
      booking.location,
      booking.services.join("; "),
      booking.budget,
      formatDateTime(booking.createdAt),
      booking.message,
      booking.notes,
    ]
      .map(escape)
      .join(","),
  );
  return [headers.map(escape).join(","), ...rows].join("\r\n");
}
