
"use client";

import { useEffect, useState } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Consent = "accepted" | "rejected";

const STORAGE_KEY = "blackmoth_cookie_consent";
const CONSENT_DURATION = 180 * 24 * 60 * 60 * 1000;

export default function CookieConsent() {
  const t = useTranslations("Cookies");

  const [consent, setConsent] = useState<Consent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const saved = JSON.parse(stored);

        if (
          saved.expiresAt > Date.now() &&
          (saved.value === "accepted" ||
            saved.value === "rejected")
        ) {
          setConsent(saved.value);
          return;
        }

        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Show the banner if storage is unavailable.
    }

    setVisible(true);
  }, []);

  useEffect(() => {
    function openPreferences() {
      setVisible(true);
    }

    window.addEventListener(
      "blackmoth:cookie-preferences",
      openPreferences
    );

    return () => {
      window.removeEventListener(
        "blackmoth:cookie-preferences",
        openPreferences
      );
    };
  }, []);

  function saveConsent(value: Consent) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          value,
          expiresAt: Date.now() + CONSENT_DURATION,
        })
      );
    } catch {
      // Keep the preference in memory if storage fails.
    }

    if (value === "rejected" && consent === "accepted") {
      setConsent("rejected");
      setVisible(false);

      // Remove standard Google Analytics cookies.
      document.cookie.split(";").forEach((cookie) => {
        const name = cookie.split("=")[0].trim();

        if (
          name === "_ga" ||
          name.startsWith("_ga_") ||
          name === "_gid" ||
          name.startsWith("_gat")
        ) {
          document.cookie =
            `${name}=; Max-Age=0; Path=/`;

          document.cookie =
            `${name}=; Max-Age=0; Path=/; Domain=.blackmoth.com.mx`;
        }
      });

      // Stop scripts already loaded during this visit.
      window.location.reload();
      return;
    }

    setConsent(value);
    setVisible(false);
  }

  return (
    <>
      {consent === "accepted" && (
        <GoogleTagManager gtmId="GTM-5834NF5W" />
      )}

      {visible && (
        <section
          aria-label={t("label")}
          className="
            fixed inset-x-0 bottom-0 z-[100]
            border-t border-[#DDD8CA]/15
            bg-[#191A17]/95
            font-inter text-[#DDD8CA]
            backdrop-blur-xl
            blackmoth-cookie-banner
          "
        >
          <div
            className="
              mx-auto flex max-w-[1600px]
              flex-col gap-3
              px-5 py-3
              md:flex-row md:items-center
              md:justify-between
              md:gap-8 md:px-10
              lg:px-16
            "
          >
            <p className="text-xs leading-relaxed text-[#DDD8CA]/75">
              {t("description")}{" "}

              <Link
                href="/privacidad"
                className="
                  whitespace-nowrap
                  text-[#DDD8CA]
                  underline underline-offset-4
                  transition-opacity hover:opacity-60
                "
              >
                {t("privacy")}
              </Link>
            </p>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => saveConsent("rejected")}
                className="
                  flex-1 cursor-pointer
                  border border-[#DDD8CA]/40
                  px-6 py-2.5
                  text-xs font-medium
                  transition-colors
                  hover:bg-[#DDD8CA]/10
                  focus-visible:outline
                  focus-visible:outline-offset-2
                  md:flex-none
                "
              >
                {t("reject")}
              </button>

              <button
                type="button"
                onClick={() => saveConsent("accepted")}
                className="
                  flex-1 cursor-pointer
                  border border-[#DDD8CA]/40
                  px-6 py-2.5
                  text-xs font-medium
                  transition-colors
                  hover:bg-[#DDD8CA]/10
                  focus-visible:outline
                  focus-visible:outline-offset-2
                  md:flex-none
                "
              >
                {t("accept")}
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
