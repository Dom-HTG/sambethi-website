import crypto from "node:crypto";
import { rest } from "./supabase.mjs";

export const STATUSES = ["new", "contacted", "confirmed", "completed", "cancelled"];

function nowIso() {
  return new Date().toISOString();
}

function newId() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let body = "";
  const bytes = crypto.randomBytes(6);
  for (let i = 0; i < 6; i += 1) body += alphabet[bytes[i] % alphabet.length];
  return `SB-${body}`;
}

function rowToBooking(row) {
  return {
    id: row.id,
    status: row.status,
    occasion: row.occasion ?? "",
    date: row.date ?? "",
    guests: row.guests ?? "",
    location: row.location ?? "",
    services: Array.isArray(row.services) ? row.services : [],
    budget: row.budget ?? "",
    name: row.name ?? "",
    email: row.email ?? "",
    phone: row.phone ?? "",
    message: row.message ?? "",
    notes: row.notes ?? "",
    source: row.source ?? "website",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    activity: Array.isArray(row.activity) ? row.activity : [],
  };
}

function bookingToRow(booking) {
  return {
    id: booking.id,
    status: booking.status,
    occasion: booking.occasion,
    date: booking.date,
    guests: booking.guests,
    location: booking.location,
    services: booking.services,
    budget: booking.budget,
    name: booking.name,
    email: booking.email,
    phone: booking.phone,
    message: booking.message,
    notes: booking.notes,
    source: booking.source,
    created_at: booking.createdAt,
    updated_at: booking.updatedAt,
    activity: booking.activity,
  };
}

export async function listBookings({ status, q } = {}) {
  const params = { select: "*", order: "created_at.desc" };
  if (status && STATUSES.includes(status)) params.status = `eq.${status}`;
  const data = await rest("bookings", { params });

  let items = (Array.isArray(data) ? data : []).map(rowToBooking);
  if (q) {
    const needle = q.trim().toLowerCase();
    if (needle) {
      items = items.filter((booking) => {
        const haystack = [
          booking.id,
          booking.name,
          booking.email,
          booking.phone,
          booking.occasion,
          booking.location,
          booking.message,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(needle);
      });
    }
  }
  return items;
}

export async function getBooking(id) {
  const data = await rest("bookings", {
    params: { select: "*", id: `eq.${id}`, limit: "1" },
  });
  if (!Array.isArray(data) || data.length === 0) return null;
  return rowToBooking(data[0]);
}

function sanitizeText(value, max = 4000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function sanitizeStringArray(value, max = 12) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => sanitizeText(item, 120))
    .filter(Boolean)
    .slice(0, max);
}

export function normalizePayload(input = {}) {
  return {
    occasion: sanitizeText(input.occasion, 160),
    date: sanitizeText(input.date, 120),
    guests: sanitizeText(input.guests, 60),
    location: sanitizeText(input.location, 200),
    services: sanitizeStringArray(input.services),
    budget: sanitizeText(input.budget, 120),
    name: sanitizeText(input.name, 160),
    email: sanitizeText(input.email, 200).toLowerCase(),
    phone: sanitizeText(input.phone, 60),
    message: sanitizeText(input.message, 5000),
  };
}

export async function createBooking(input) {
  const payload = normalizePayload(input);
  const at = nowIso();

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const booking = {
      ...payload,
      id: newId(),
      status: "new",
      source: "website",
      notes: "",
      createdAt: at,
      updatedAt: at,
      activity: [{ at, by: "Website", action: "Booking request received" }],
    };
    try {
      const data = await rest("bookings", {
        method: "POST",
        body: bookingToRow(booking),
        prefer: "return=representation",
      });
      const row = Array.isArray(data) ? data[0] : data;
      if (row) return rowToBooking(row);
      throw new Error("Database returned no booking row.");
    } catch (error) {
      if (error.code === "23505") continue;
      throw error;
    }
  }

  throw new Error("Could not allocate a unique booking id.");
}

export async function updateBooking(id, patch, actor = "Admin") {
  const current = await getBooking(id);
  if (!current) return null;

  const at = nowIso();
  const next = { ...current, activity: [...current.activity] };

  if (patch.status && STATUSES.includes(patch.status) && patch.status !== current.status) {
    next.activity.push({
      at,
      by: actor,
      action: `Status changed from ${current.status} to ${patch.status}`,
    });
    next.status = patch.status;
  }

  if (typeof patch.notes === "string") {
    const nextNotes = sanitizeText(patch.notes, 5000);
    if (nextNotes !== (current.notes || "")) {
      next.activity.push({ at, by: actor, action: "Internal note updated" });
      next.notes = nextNotes;
    }
  }

  const editable = ["occasion", "date", "guests", "location", "budget", "name", "email", "phone", "message"];
  for (const key of editable) {
    if (typeof patch[key] === "string") {
      const normalized = key === "email"
        ? sanitizeText(patch[key], 200).toLowerCase()
        : sanitizeText(patch[key], key === "message" ? 5000 : 200);
      if (normalized !== current[key]) {
        next[key] = normalized;
        next.activity.push({ at, by: actor, action: `Updated ${key}` });
      }
    }
  }

  if (Array.isArray(patch.services)) {
    const services = sanitizeStringArray(patch.services);
    if (JSON.stringify(services) !== JSON.stringify(current.services || [])) {
      next.services = services;
      next.activity.push({ at, by: actor, action: "Updated services" });
    }
  }

  next.updatedAt = at;

  const data = await rest("bookings", {
    method: "PATCH",
    params: { id: `eq.${id}`, select: "*" },
    body: {
      status: next.status,
      occasion: next.occasion,
      date: next.date,
      guests: next.guests,
      location: next.location,
      services: next.services,
      budget: next.budget,
      name: next.name,
      email: next.email,
      phone: next.phone,
      message: next.message,
      notes: next.notes,
      updated_at: next.updatedAt,
      activity: next.activity,
    },
    prefer: "return=representation",
  });

  if (!Array.isArray(data) || data.length === 0) return null;
  return rowToBooking(data[0]);
}

export async function deleteBooking(id) {
  const data = await rest("bookings", {
    method: "DELETE",
    params: { id: `eq.${id}`, select: "id" },
    prefer: "return=representation",
  });
  return Array.isArray(data) && data.length > 0;
}

export async function getStats() {
  const data = await rest("bookings", {
    params: { select: "status,created_at,updated_at" },
  });

  const all = Array.isArray(data) ? data : [];
  const byStatus = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  for (const booking of all) {
    if (byStatus[booking.status] === undefined) byStatus[booking.status] = 0;
    byStatus[booking.status] += 1;
  }
  const weekAgo = Date.now() - 1000 * 60 * 60 * 24 * 7;
  const newThisWeek = all.filter(
    (booking) => new Date(booking.created_at).getTime() >= weekAgo,
  ).length;
  const lastUpdated = all.reduce(
    (latest, booking) => (booking.updated_at > latest ? booking.updated_at : latest),
    "",
  );
  return {
    total: all.length,
    byStatus,
    newThisWeek,
    awaitingReply: byStatus.new || 0,
    lastUpdated: lastUpdated || null,
  };
}
