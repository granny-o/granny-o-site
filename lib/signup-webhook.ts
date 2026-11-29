"use client";

// Google Apps Script rejects the CORS preflight that Content-Type:
// application/json triggers. text/plain is a simple request, so the
// browser can POST from the static export with no dashboard env.

export const WAITLIST_WEBHOOK_FALLBACK_URL =
  "https://script.google.com/macros/s/AKfycbycQz7d0f-_j3p5UOIdkxFzPd8UDxky3jvrG4BWkRSDTM6n1CCcqju5YpcCz4c0bP7b/exec";

const WEBHOOK_URL =
  process.env.NEXT_PUBLIC_WAITLIST_WEBHOOK_URL ||
  WAITLIST_WEBHOOK_FALLBACK_URL;

export type SignupValue = string | number | string[];

export async function postSignup(
  payload: Record<string, SignupValue>,
): Promise<boolean> {
  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return false;
    const data: unknown = await res.json();
    return (
      typeof data === "object" &&
      data !== null &&
      (data as { ok?: unknown }).ok === true
    );
  } catch {
    return false;
  }
}
