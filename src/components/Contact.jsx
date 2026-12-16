import { useState } from "react";
import { Check, Clock, Copy, Mail, MapPin, Send } from "lucide-react";
import { PROJECT_TYPES, SITE } from "../data/site";
import { copyText } from "../lib/clipboard";
import LocalClock from "./LocalClock";
import SectionHeader from "./SectionHeader";
import SocialLinks from "./SocialLinks";

const EMPTY_FORM = {
  name: "",
  email: "",
  type: PROJECT_TYPES[0],
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");
  const [copyState, setCopyState] = useState("idle");
  const copied = copyState === "copied";

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const handleCopy = async () => {
    const ok = await copyText(SITE.email);
    setCopyState(ok ? "copied" : "error");
    if (ok) window.setTimeout(() => setCopyState("idle"), 2200);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const subject = `Portfolio enquiry from ${form.name.trim() || "a visitor"}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project type: ${form.type}`,
      "",
      form.message.trim(),
    ].join("\n");
    const honeypot =
      event.currentTarget.elements.namedItem("_gotcha")?.value || "";

    if (!SITE.contactEndpoint || SITE.contactEndpoint === "mailto") {
      setStatus("mailto");
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(SITE.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          type: form.type,
          message: form.message.trim(),
          subject,
          body,
          _replyto: form.email.trim(),
          _subject: subject,
          _gotcha: honeypot,
        }),
      });
      const result = await response.json().catch(() => null);
      if (
        !response.ok ||
        result?.success === false ||
        result?.ok === false
      ) {
        throw new Error(result?.message || `Request failed: ${response.status}`);
      }
      setStatus("success");
      setForm(EMPTY_FORM);
    } catch {
      setStatus("error");
    }
  };

  const statusMessage = {
    success: "Message sent. Thank you — I'll get back to you soon.",
    mailto: "Your email app should open with the message ready to send.",
    error: `Something went wrong. Please email me directly at ${SITE.email}.`,
  }[status];

  return (
    <section id="contact" className="relative border-t border-hairline py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,var(--glow),transparent_70%)]"
      />

      <div className="shell relative">
        <SectionHeader
          number="06"
          label="Contact"
          title={
            <>
              Have a project in mind or an{" "}
              <span className="text-gradient-gold">opportunity to discuss?</span>
            </>
          }
          description="I am open to full-time software engineering opportunities, freelance engagements, and meaningful collaborations. Feel free to reach out to discuss your project or opportunity."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div className="space-y-4" data-reveal>
            <div className="card p-5">
              <p className="mono-label text-[9px] gold-label">Email</p>
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE.email}`}
                  className="min-w-0 truncate text-sm font-semibold text-ink transition-colors hover:text-gold-text"
                >
                  {SITE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="icon-btn h-8 w-8 shrink-0"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  title={copied ? "Copied" : "Copy email address"}
                >
                  {copied ? (
                    <Check size={14} className="text-emerald" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
              <span role="status" aria-live="polite" className="sr-only">
                {copyState === "copied"
                  ? "Email address copied to clipboard."
                  : copyState === "error"
                    ? `Could not copy automatically. The email address is ${SITE.email}.`
                    : ""}
              </span>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  <MapPin size={12} className="text-gold-text" />
                  {SITE.shortLocation}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  <Clock size={12} className="text-gold-text" />
                  <LocalClock />
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-text">
                  <span className="status-dot" />
                  Available
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface/40 p-5">
              <p className="mono-label text-[9px] gold-label">Elsewhere</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                You can also reach me on GitHub, X, or Facebook.
              </p>
              <SocialLinks variant="rows" className="mt-3.5" />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="card p-5 sm:p-6"
            data-reveal
            style={{ transitionDelay: "80ms" }}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="mono-label text-[9px] gold-label">Project brief</p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.03em] text-ink">
                  Send a message
                </h3>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/30 bg-gold/[0.07] text-gold-text">
                <Mail size={16} />
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="mono-label text-[8px]">Your name</span>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  className="field"
                  placeholder="Ada Lovelace"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="mono-label text-[8px]">Email address</span>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  className="field"
                  placeholder="you@company.com"
                />
              </label>
            </div>

            <label className="mt-4 flex flex-col gap-1.5">
              <span className="mono-label text-[8px]">What is this about?</span>
              <select
                name="type"
                value={form.type}
                onChange={update("type")}
                className="field"
              >
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-4 flex flex-col gap-1.5">
              <span className="mono-label text-[8px]">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                className="field resize-y"
                placeholder="A little context about the product, team, scope, or timeline…"
              />
            </label>

            <div className="hidden" aria-hidden="true">
              <label>
                Leave this field empty
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[18rem] text-[11px] leading-5 text-muted">
                {SITE.contactEndpoint
                  ? "Your message will be sent directly from this page."
                  : "This form opens your email app with the message prefilled. Prefer direct contact? Copy the email address above."}
              </p>
              <button
                type="submit"
                className="btn btn-primary shrink-0"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message"}
                <Send size={14} />
              </button>
            </div>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-3 rounded-md border px-3 py-2 text-xs leading-5 ${
                  status === "success"
                    ? "border-emerald/30 bg-emerald/[0.06] text-emerald-text"
                    : status === "error"
                      ? "border-gold/40 bg-gold/[0.07] text-gold-text"
                      : "border-blue/30 bg-blue/[0.06] text-blue"
                }`}
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
