"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const inputClass =
  "w-full px-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0";
const labelText = "font-body text-label-md uppercase tracking-widest text-light-on-surface";

/**
 * There is no backend, so the inquiry is handed to the visitor's email app
 * (mailto:) addressed to the atelier, instead of pretending it was sent.
 */
export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const body = `${get("message")}\n\n— ${get("name")} (${get("email")})`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(get("subject"))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
      <label className="flex flex-col gap-gutter-xs">
        <span className={labelText}>Full Name</span>
        <input name="name" type="text" required placeholder="Your full name" autoComplete="name" className={inputClass} />
      </label>
      <label className="flex flex-col gap-gutter-xs">
        <span className={labelText}>Email Address</span>
        <input name="email" type="email" required placeholder="you@domain.com" autoComplete="email" className={inputClass} />
      </label>
      <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
        <span className={labelText}>Subject</span>
        <input name="subject" type="text" required placeholder="Timepiece availability, strap inquiry, or servicing" className={inputClass} />
      </label>
      <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
        <span className={labelText}>Message</span>
        <textarea name="message" rows={5} required placeholder="Share your inquiry with our concierge..." className={inputClass} />
      </label>
      <div className="sm:col-span-2 pt-gutter-xs flex flex-wrap items-center gap-gutter-md">
        <button
          type="submit"
          className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container"
        >
          Send Inquiry
        </button>
        {opened && (
          <span role="status" className="font-body text-body-md text-light-on-surface">
            Your email app should now open with the inquiry ready to send.
          </span>
        )}
      </div>
    </form>
  );
}
