import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LogoMark, Wordmark } from "../../components/Logo";
import { adminApi } from "../../lib/admin";
import type { SessionResponse, SessionUser } from "../../lib/admin";

function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

const AUTH_ERRORS: Record<string, string> = {
  google_not_configured:
    "Google sign-in is not configured yet. Add your OAuth credentials to the .env file.",
  state_mismatch: "Your sign-in session expired. Please try again.",
  token_exchange_failed: "Google could not complete the sign-in. Please try again.",
  profile_fetch_failed: "We could not read your Google profile. Please try again.",
  email_not_verified: "Your Google email is not verified.",
  not_authorized: "That Google account is not on the admin allowlist.",
  missing_code: "Google did not return a sign-in code. Please try again.",
  missing_email: "Your Google account did not share an email address.",
  callback_failed: "Something went wrong during sign-in. Please try again.",
};

export function Login({
  config,
  onAuthenticated,
}: {
  config: SessionResponse;
  onAuthenticated: (user: SessionUser) => void;
}) {
  const [params] = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reason = params.get("auth") === "error" ? params.get("reason") : null;
  const authError = reason ? AUTH_ERRORS[reason] || "Sign-in failed. Please try again." : null;

  async function demo() {
    setBusy(true);
    setError(null);
    try {
      const { user } = await adminApi.loginDemo();
      onAuthenticated(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start the demo session.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-paper lg:grid-cols-[1.05fr_1fr]">
      {/* ——— Brand rail ——— */}
      <aside className="relative hidden overflow-hidden bg-espresso text-bone lg:flex lg:flex-col lg:justify-between">
        <LogoMark
          mono
          className="pointer-events-none absolute -bottom-24 -right-24 h-[34rem] w-[34rem] text-bone opacity-[0.05]"
        />
        <div className="relative px-14 pt-14">
          <div className="flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <Wordmark onDark size="lg" />
          </div>
        </div>
        <div className="relative px-14 pb-16">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-clay">
            <span className="h-px w-8 bg-clay/60" />
            Admin · Central desk
          </p>
          <h1 className="serif mt-8 max-w-[13ch] text-[clamp(2.6rem,4.4vw,4.2rem)] font-light leading-[1.05] tracking-[-0.015em]">
            Every booking, <em className="italic">one calm room.</em>
          </h1>
          <p className="mt-7 max-w-sm leading-relaxed text-bone-muted">
            Track enquiries from first hello to the final toast. Update statuses, keep private
            notes and always know who needs a reply.
          </p>
        </div>
        <div className="relative border-t border-bone/10 px-14 py-7 text-[10px] uppercase tracking-[0.24em] text-bone-muted">
          Sambeth and Sons Limited · Lagos
        </div>
      </aside>

      {/* ——— Sign-in ——— */}
      <main className="flex items-center justify-center px-5 py-16 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <LogoMark className="h-10 w-10" />
            <Wordmark />
          </div>

          <p className="text-[10px] uppercase tracking-[0.26em] text-clay">Admin access</p>
          <h2 className="serif mt-4 text-4xl font-light tracking-[-0.01em]">Welcome back.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Sign in with the Google account linked to Sambethi to manage bookings.
          </p>

          {authError ? (
            <p
              role="alert"
              className="mt-7 border-l-2 border-err bg-err/[0.06] px-4 py-3 text-sm text-err"
            >
              {authError}
            </p>
          ) : null}

          <div className="mt-8 space-y-3">
            <a
              href="/api/auth/google"
              aria-disabled={!config.googleConfigured}
              className={`group flex w-full items-center justify-center gap-3 rounded-full border border-ink/15 bg-white px-6 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-ink transition-[transform,box-shadow,border-color] duration-200 ease-out ${
                config.googleConfigured
                  ? "hover:border-ink/35 hover:shadow-[0_10px_30px_-18px_rgba(38,33,25,0.55)] active:scale-[0.99]"
                  : "cursor-not-allowed opacity-50"
              }`}
              onClick={(event) => {
                if (!config.googleConfigured) event.preventDefault();
              }}
            >
              <GoogleG className="h-5 w-5" />
              Continue with Google
            </a>

            {config.demoAuthEnabled ? (
              <button
                type="button"
                onClick={demo}
                disabled={busy}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-paper transition-[transform,background-color] duration-200 ease-out hover:bg-clay active:scale-[0.99] disabled:opacity-60"
              >
                {busy ? "Opening dashboard…" : "Enter demo dashboard"}
              </button>
            ) : null}
          </div>

          {error ? (
            <p role="alert" className="mt-4 text-sm text-err">
              {error}
            </p>
          ) : null}

          {!config.googleConfigured ? (
            <div className="mt-8 border-t border-line pt-6 text-[13px] leading-relaxed text-muted">
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Setup</p>
              <p className="mt-2">
                Add <code className="rounded bg-tint px-1.5 py-0.5 text-ink">GOOGLE_CLIENT_ID</code>{" "}
                and{" "}
                <code className="rounded bg-tint px-1.5 py-0.5 text-ink">GOOGLE_CLIENT_SECRET</code>{" "}
                to your <code className="rounded bg-tint px-1.5 py-0.5 text-ink">.env</code> file,
                then restart. A demo sign-in is available locally until then.
              </p>
            </div>
          ) : null}

          <a
            href="/"
            className="mt-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink"
          >
            ← Back to website
          </a>
        </div>
      </main>
    </div>
  );
}
