"use client";

import { useRef, useState } from "react";
import { postSignup } from "@/lib/signup-webhook";

const inputClass =
  "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-700";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SAVE_ERROR = "We couldn't save this. Please try again.";

export function WaitlistForm() {
  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const inflight = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inflight.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("honeypot") ?? "") !== "") {
      setError(null);
      setSaveError(null);
      setDone(true);
      return;
    }
    const email = String(data.get("email") ?? "").trim();
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setError("That email doesn't look right. Please check it.");
      return;
    }
    setError(null);
    setSaveError(null);
    inflight.current = true;
    setSaving(true);
    const saved = await postSignup({
      formType: "waitlist_or_question",
      name: String(data.get("firstName") ?? "").trim(),
      email,
      phone: "",
      zipCode: String(data.get("zip") ?? "").trim(),
      updateChoices: data.getAll("topics").map(String),
      message: String(data.get("message") ?? "").trim(),
      sourceUrl: window.location.href,
    });
    inflight.current = false;
    setSaving(false);
    if (!saved) {
      setSaveError(SAVE_ERROR);
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <p className="text-lg font-semibold">
          You&apos;re on the list. We&apos;ll email you when live gift shipping
          opens and before spring pickup.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="waitlist-title"
      aria-busy={saving}
      className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <div className="sr-only">
        <label htmlFor="wl-honeypot">honeypot</label>
        <input
          id="wl-honeypot"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div>
        <label htmlFor="wl-first" className="block text-sm font-medium">
          First name
        </label>
        <p id="wl-first-help" className="text-xs text-stone-500">Optional.</p>
        <input id="wl-first" name="firstName" autoComplete="given-name" aria-describedby="wl-first-help" className={inputClass} />
      </div>
      <div>
        <label htmlFor="wl-email" className="block text-sm font-medium">
          Email
        </label>
        <p id="wl-email-help" className="text-xs text-stone-500">Required.</p>
        <input
          id="wl-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "wl-email-help wl-email-error" : "wl-email-help"}
          className={inputClass}
        />
        {error && (
          <p id="wl-email-error" role="alert" className="mt-1 text-sm font-medium text-red-700">
            {error}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="wl-zip" className="block text-sm font-medium">
          ZIP code
        </label>
        <p id="wl-zip-help" className="text-xs text-stone-500">
          Optional. Helps us plan Fort Wayne pickup.
        </p>
        <input id="wl-zip" name="zip" inputMode="numeric" autoComplete="postal-code" aria-describedby="wl-zip-help" className={inputClass} />
      </div>
      <fieldset>
        <legend className="text-sm font-medium">What should we email you about?</legend>
        <div className="mt-2 space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="topics" value="gifts" className="h-4 w-4 accent-amber-700" />
            Live Holiday Gift shipping
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="topics" value="plants" className="h-4 w-4 accent-amber-700" />
            Spring 2027 plants (Fort Wayne pickup)
          </label>
        </div>
      </fieldset>
      <div>
        <label htmlFor="wl-message" className="block text-sm font-medium">
          Message
        </label>
        <p id="wl-message-help" className="text-xs text-stone-500">
          Optional. Questions for Granny O go here.
        </p>
        <textarea id="wl-message" name="message" rows={3} aria-describedby="wl-message-help" className={inputClass} />
      </div>
      <p className="text-xs text-stone-600">
        By joining, you agree to get emails from Granny O about these updates.
        Unsubscribe anytime.
      </p>
      <p className="text-xs text-stone-600">
        We use what you enter here only to send these updates and answer your
        message.
      </p>
      {saveError && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {saveError}
        </p>
      )}
      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-full bg-amber-700 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {saving ? "Saving..." : "Join the waitlist"}
      </button>
    </form>
  );
}
