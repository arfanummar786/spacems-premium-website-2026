"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle, Info } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { site } from "@/data/site";

type Props = {
  submitLabel?: string;
  product?: string;
  defaultMessage?: string;
  tone?: "light" | "dark";
};

const empty: EnquiryInput = { name: "", company: "", email: "", phone: "", message: "", website: "" };

export function EnquiryForm({ submitLabel = "Send Enquiry", product, defaultMessage = "", tone = "light" }: Props) {
  const uid = useId();
  const [values, setValues] = useState<EnquiryInput>({ ...empty, message: defaultMessage });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryInput, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const dark = tone === "dark";

  const update = (k: keyof EnquiryInput, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors(validateEnquiry(next));
  };

  const blur = (k: keyof EnquiryInput) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateEnquiry(values));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateEnquiry(values);
    setErrors(errs);
    setTouched({ name: true, company: true, email: true, phone: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, product }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || "Please check the highlighted fields.");
      }
      setStatus("success");
      setValues({ ...empty });
      setTouched({});
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = (k: keyof EnquiryInput, label: string, opts: { type?: string; required?: boolean; autoComplete?: string; textarea?: boolean; span?: boolean } = {}) => {
    const id = `${uid}-${k}`;
    const err = touched[k] ? errors[k] : undefined;
    const cls = `peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-6 text-[15px] outline-none transition-colors placeholder:text-transparent focus:ring-0 ${
      dark ? "border-white/25 text-white focus:border-white" : "border-charcoal/20 text-charcoal focus:border-charcoal"
    } ${err ? (dark ? "!border-[#e7a39a]" : "!border-[#a23b2f]") : ""}`;
    return (
      <div className={`relative ${opts.span ? "sm:col-span-2" : ""}`}>
        {opts.textarea ? (
          <textarea
            id={id}
            name={k}
            rows={4}
            placeholder={label}
            value={values[k] ?? ""}
            onChange={(e) => update(k, e.target.value)}
            onBlur={() => blur(k)}
            aria-invalid={!!err}
            aria-describedby={err ? `${id}-err` : undefined}
            required={opts.required}
            className={`${cls} resize-none`}
          />
        ) : (
          <input
            id={id}
            name={k}
            type={opts.type ?? "text"}
            placeholder={label}
            autoComplete={opts.autoComplete}
            value={values[k] ?? ""}
            onChange={(e) => update(k, e.target.value)}
            onBlur={() => blur(k)}
            aria-invalid={!!err}
            aria-describedby={err ? `${id}-err` : undefined}
            required={opts.required}
            className={cls}
          />
        )}
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-0 top-0 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 peer-placeholder-shown:top-6 peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-0 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.18em] ${
            dark ? "text-white/55" : "text-charcoal/55"
          }`}
        >
          {label}
          {opts.required && <span aria-hidden> *</span>}
        </label>
        {err && (
          <p id={`${id}-err`} role="alert" className={`mt-2 text-[12px] ${dark ? "text-[#f0b4ab]" : "text-[#a23b2f]"}`}>
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className={`flex flex-col items-start gap-5 py-10 ${dark ? "text-white" : ""}`}
          >
            <CircleCheck className="h-10 w-10 text-sage" aria-hidden strokeWidth={1.25} />
            <p className="text-2xl font-light tracking-tight">Thank you, your enquiry has been sent.</p>
            <p className={dark ? "text-white/65" : "body"}>Our team will get back to you shortly. For anything urgent, call {site.contact.phone}.</p>
            <button type="button" onClick={() => setStatus("idle")} className="link-underline pb-1 text-[12px] font-semibold uppercase tracking-[0.18em]">
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate aria-label="Enquiry form">
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {field("name", "Name", { required: true, autoComplete: "name" })}
              {field("company", "Company", { autoComplete: "organization" })}
              {field("email", "Email", { type: "email", required: true, autoComplete: "email" })}
              {field("phone", "Phone", { type: "tel", required: true, autoComplete: "tel" })}
              {field("message", "Message", { textarea: true, required: true, span: true })}
            </div>
            {/* Honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
              </label>
            </div>

            {status === "error" && (
              <p role="alert" className={`mt-6 flex items-start gap-2 text-[13px] ${dark ? "text-[#f0b4ab]" : "text-[#a23b2f]"}`}>
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {serverError}
              </p>
            )}

            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className={`text-[12px] ${dark ? "text-white/45" : "text-charcoal/50"}`}>* Required fields</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className={`inline-flex items-center justify-center gap-3 px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 disabled:opacity-60 ${
                  dark ? "bg-white text-charcoal hover:bg-ivory" : "bg-charcoal text-white hover:bg-sage"
                }`}
              >
                {status === "sending" && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />}
                {status === "sending" ? "Sending…" : submitLabel}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
