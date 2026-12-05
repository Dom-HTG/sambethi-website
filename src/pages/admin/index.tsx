import { useCallback, useEffect, useState } from "react";
import { LogoMark } from "../../components/Logo";
import { adminApi } from "../../lib/admin";
import type { SessionResponse, SessionUser } from "../../lib/admin";
import { Dashboard } from "./Dashboard";
import { Login } from "./Login";

export default function AdminApp() {
  const [loading, setLoading] = useState(true);
  const [config, setConfig] = useState<SessionResponse | null>(null);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [fatal, setFatal] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const session = await adminApi.session();
        if (cancelled) return;
        setConfig(session);
        setUser(session.user);
      } catch (error) {
        if (cancelled) return;
        setFatal(error instanceof Error ? error.message : "Could not reach the admin API.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Bookings · Sambethi Admin";
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !robots;
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    const previousRobots = robots.content;
    robots.content = "noindex, nofollow";
    return () => {
      document.title = previousTitle;
      if (created) robots?.remove();
      else if (robots) robots.content = previousRobots;
    };
  }, []);

  const handleUnauthorized = useCallback(() => setUser(null), []);
  const handleLogout = useCallback(() => {
    setUser(null);
    setConfig((current) => (current ? { ...current, user: null } : current));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-paper">
        <LogoMark className="h-12 w-12 animate-pulse text-ink" />
        <p className="text-[10px] uppercase tracking-[0.28em] text-muted">Opening the desk…</p>
      </div>
    );
  }

  if (fatal || !config) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-6">
        <div className="max-w-sm text-center">
          <LogoMark className="mx-auto h-11 w-11 text-ink" />
          <p className="serif mt-6 text-2xl font-light">The desk is not reachable.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {fatal || "The admin API did not respond."} Make sure the API server is running.
          </p>
          <a
            href="/admin"
            className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-paper transition-colors hover:bg-clay"
          >
            Try again
          </a>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Login
        config={config}
        onAuthenticated={(nextUser) => {
          setUser(nextUser);
          setConfig((current) => (current ? { ...current, user: nextUser } : current));
        }}
      />
    );
  }

  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
      onUnauthorized={handleUnauthorized}
    />
  );
}
