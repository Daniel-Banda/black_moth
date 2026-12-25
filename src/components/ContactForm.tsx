
"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Loader2,
  Check,
  ShieldCheck,
  Plus,
  Minus,
} from "lucide-react";

import {
  Turnstile,
  type TurnstileInstance,
} from "@marsidev/react-turnstile";

const apiErrorCodes = [
  "requestTooLarge", "invalidRequest", "invalidData",
  "rateLimited", "serviceUnavailable", "verificationFailed",
  "verificationUnavailable", "submission", "processing",
] as const;

const initialData = {
  name: "",
  email: "",
  phone: "",
  project: "",
  website: "",
};

const cardStyles =
  "blackmoth-contact-card w-full rounded-2xl border border-[#DDD8CA]/10 bg-[#191A17] shadow-[0_20px_80px_rgba(0,0,0,0.2)]";

const inputStyles =
  "blackmoth-input w-full rounded-none border-b border-[#DDD8CA]/15 bg-transparent px-0 py-2.5 text-lg font-medium tracking-[-0.035em] text-white caret-white outline-none transition-colors duration-300 placeholder:font-normal placeholder:text-[#777970] hover:border-[#DDD8CA]/35 focus:border-[#DDD8CA] disabled:cursor-not-allowed disabled:opacity-50";

const labelStyles =
  "blackmoth-contact-label block text-lg font-semibold leading-snug tracking-[-0.04em] text-[#DDD8CA]";

export function ContactForm() {
  const t = useTranslations("ContactForm");
  const locale = useLocale();
  const [form, setForm] = useState(initialData);

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [message, setMessage] = useState("");

  const [turnstileToken, setTurnstileToken] =
    useState<string | null>(null);

  const [verificationError, setVerificationError] =
    useState(false);

  const turnstileRef = useRef<TurnstileInstance>(null);

  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  function updateField(
    field: keyof typeof initialData,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function resetVerification() {
    setTurnstileToken(null);
    setVerificationError(false);
    turnstileRef.current?.reset();
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === "loading") return;

    if (!turnstileToken) {
      setStatus("error");
      setMessage(
        "verificationRequired"
      );
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          turnstileToken,
        }),
      });

      const raw = await response.text();

      let result;

      try {
        result = JSON.parse(raw);
      } catch {
        throw new Error(
          "processing"
        );
      }

      if (!response.ok || result?.success !== true) {
        throw new Error(
          typeof result?.errorCode === "string"
            ? result.errorCode
            : typeof result?.code === "string"
              ? result.code
              : "submission"
        );
      }

      setStatus("success");
      setForm(initialData);
      setTurnstileToken(null);

    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error && apiErrorCodes.some((code) => code === error.message)
          ? error.message
          : "submission"
      );

      resetVerification();
    }
  }

  /* =========================================
     SUCCESS STATE
     ========================================= */

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        role="status"
        className={`${cardStyles} flex min-h-[420px] flex-col justify-center`}
      >

        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#DDD8CA]/20">
          <Check
            size={22}
            strokeWidth={1.5}
            className="text-[#DDD8CA]"
          />
        </div>

        <span className="mb-5 text-xs uppercase tracking-[0.2em] text-[#DDD8CA]/40">
          {t("success.label")}
        </span>

        <h2 className="text-5xl font-medium leading-none tracking-[-0.06em] md:text-6xl">
          {t("success.heading")}
        </h2>

        <p className="mt-5 max-w-sm text-base leading-relaxed text-[#DDD8CA]/55">
          {t("success.description")}
        </p>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
            setTurnstileToken(null);
            setVerificationError(false);
          }}
          className="group mt-8 flex w-fit cursor-pointer items-center gap-3 border-b border-[#DDD8CA]/30 pb-2 text-sm transition-colors hover:border-[#DDD8CA]"
        >
          {t("success.another")}

          <ArrowUpRight
            size={15}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>

      </motion.div>
    );
  }

  /* =========================================
     CONTACT FORM
     ========================================= */

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={status === "loading"}
      className={`${cardStyles} blackmoth-contact-form flex flex-col`}
    >

      {/* Name */}
      <div>
        <label htmlFor="name" className={labelStyles}>
          <span className="mr-2 text-[#DDD8CA]/35">
            01.
          </span>

          {t("name.label")}
          <span className="ml-1 text-[#DDD8CA]/40">*</span>
        </label>

        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={t("name.placeholder")}
          value={form.name}
          onChange={(e) =>
            updateField("name", e.target.value)
          }
          required
          minLength={2}
          maxLength={150}
          disabled={status === "loading"}
          className={inputStyles}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelStyles}>
          <span className="mr-2 text-[#DDD8CA]/35">
            02.
          </span>

          {t("email.label")}
          <span className="ml-1 text-[#DDD8CA]/40">*</span>
        </label>

        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={t("email.placeholder")}
          value={form.email}
          onChange={(e) =>
            updateField("email", e.target.value)
          }
          required
          maxLength={254}
          disabled={status === "loading"}
          className={inputStyles}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelStyles}>
          <span className="mr-2 text-[#DDD8CA]/35">
            03.
          </span>

          {t("phone.label")}

          <span className="ml-2 text-xs font-normal tracking-normal text-[#DDD8CA]/35">
            {t("optional")}
          </span>
        </label>

        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+52"
          value={form.phone}
          onChange={(e) =>
            updateField("phone", e.target.value)
          }
          maxLength={40}
          disabled={status === "loading"}
          className={inputStyles}
        />
      </div>

      {/* Project */}
      <div>
        <label htmlFor="project" className={labelStyles}>
          <span className="mr-2 text-[#DDD8CA]/35">
            04.
          </span>

          {t("project.label")}
          <span className="ml-1 text-[#DDD8CA]/40">*</span>
        </label>

        <textarea
          id="project"
          name="project"
          rows={3}
          placeholder={t("project.placeholder")}
          value={form.project}
          onChange={(e) =>
            updateField("project", e.target.value)
          }
          required
          minLength={10}
          maxLength={5000}
          disabled={status === "loading"}
          className={`${inputStyles} blackmoth-project-input block resize-y`}
        />
      </div>

      {/* Hidden anti-spam field */}
      <div aria-hidden="true" className="hidden">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) =>
            updateField("website", e.target.value)
          }
        />
      </div>

      {/* Privacy and security */}
      <div className="flex flex-col gap-3">

        {/* Privacy accordion */}
        <details className="group/privacy w-full">

          <summary className="flex cursor-pointer list-none select-none items-center justify-between gap-4 text-xs font-medium text-[#DDD8CA]/50 transition-colors duration-300 hover:text-[#DDD8CA] [&::-webkit-details-marker]:hidden">

            <span className="flex items-center gap-2">

              <ShieldCheck
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              {t("privacy.heading")}

            </span>

            <span className="relative flex h-4 w-4 items-center justify-center">

              <Plus
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="absolute transition-all duration-300 group-open/privacy:rotate-90 group-open/privacy:opacity-0"
              />

              <Minus
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="absolute -rotate-90 opacity-0 transition-all duration-300 group-open/privacy:rotate-0 group-open/privacy:opacity-100"
              />

            </span>

          </summary>

          <div className="mt-3 space-y-3 border-l border-[#DDD8CA]/15 pl-4 text-xs leading-relaxed text-[#DDD8CA]/55">

            <p>
              {t("privacy.description")}
            </p>

            <p>
              {t("privacy.more")}{" "}

              <Link
                href="/privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DDD8CA]/80 underline underline-offset-4 transition-colors hover:text-[#DDD8CA]"
              >
                {t("privacy.link")}
              </Link>
              .
            </p>

          </div>

        </details>

        {/* Cloudflare Turnstile */}
        <div className="flex flex-col gap-2">

          {siteKey ? (
            <Turnstile
              ref={turnstileRef}
              siteKey={siteKey}
              options={{
                theme: "dark",
                language: locale === "es" ? "es" : "en",
                appearance: "interaction-only",
                size: "flexible",
                action: "contact",
                refreshExpired: "auto",
              }}
              onSuccess={(token) => {
                setTurnstileToken(token);
                setVerificationError(false);
              }}
              onExpire={() => {
                setTurnstileToken(null);
              }}
              onError={() => {
                setTurnstileToken(null);
                setVerificationError(true);
              }}
              onTimeout={() => {
                setTurnstileToken(null);
                setVerificationError(true);
              }}
            />
          ) : (
            <p
              role="alert"
              className="text-xs text-red-400"
            >
              {t("security.unavailable")}
            </p>
          )}

          {verificationError && (
            <div className="flex flex-col gap-2">

              <p
                role="alert"
                className="text-xs text-red-400"
              >
                {t("security.failed")}
              </p>

              <button
                type="button"
                onClick={resetVerification}
                disabled={status === "loading"}
                className="w-fit cursor-pointer border-b border-[#DDD8CA]/30 pb-1 text-xs text-[#DDD8CA] hover:border-[#DDD8CA]"
              >
                {t("security.retry")}
              </button>

            </div>
          )}

          {siteKey && !verificationError && (
            <p
              aria-live="polite"
              className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.15em] text-[#DDD8CA]/40"
            >
              {turnstileToken ? (
                <>
                  <Check size={12} />
                  {t("security.secure")}
                </>
              ) : (
                <>
                  <Loader2
                    size={12}
                    className="animate-spin"
                  />
                  {t("security.verifying")}
                </>
              )}
            </p>
          )}

        </div>

      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={
          status === "loading" ||
          !turnstileToken
        }
        className="blackmoth-submit group flex w-full cursor-pointer items-center justify-between rounded-lg bg-[#DDD8CA] px-5 py-4 text-base font-semibold tracking-[-0.035em] text-[#10110F] transition-colors duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >

        <span aria-live="polite">
          {status === "loading"
            ? t("sending")
            : t("submit")}
        </span>

        {status === "loading" ? (
          <Loader2
            size={20}
            strokeWidth={1.5}
            className="animate-spin"
            aria-hidden="true"
          />
        ) : (
          <ArrowUpRight
            size={22}
            strokeWidth={1.5}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        )}

      </button>

      {/* Error message */}
      {status === "error" && (
        <motion.div
          initial={{ opacity:0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="border-l border-red-400/60 pl-4 text-sm leading-relaxed text-red-400"
        >
          {t(`errors.${message}`)}
        </motion.div>
      )}

    </form>
  );
}
