
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { Navbar } from "../../components/Navbar";
import { ContactForm } from "../../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — BLACKMOTH",
  description:
    "Have a project in mind? Get in touch with BLACKMOTH.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="blackmoth-contact-page flex min-h-dvh flex-col bg-[#10110F] font-inter text-[#DDD8CA] selection:bg-[#DDD8CA] selection:text-[#10110F]">

        {/* Main content */}
        <section className="mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-10 px-6 pb-10 pt-28 md:px-12 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-16 lg:px-16 lg:pb-8 lg:pt-24 xl:gap-24">

          {/* Left column */}
          <div className="flex min-w-0 flex-col items-start">

            <span className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-[#DDD8CA]/40">
              01 / Get in touch
            </span>

            <h1 className="blackmoth-contact-heading font-medium leading-[0.95] tracking-[-0.075em]">
              Let&apos;s make
              <br />
              something
              <br />
              together.
            </h1>

            <p className="mt-6 max-w-sm text-base leading-relaxed tracking-[-0.025em] text-[#DDD8CA]/55 md:text-lg">
              Tell us what you have in mind.
              <br />
              We&apos;ll take it from there.
            </p>

            <div className="mt-8 lg:mt-10">

              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#DDD8CA]/40">
                Prefer email?
              </p>

              <a
                href="mailto:blackmoth.inbox@gmail.com"
                className="group inline-flex max-w-full items-center gap-2 break-all border-b border-[#DDD8CA]/25 pb-1.5 text-sm font-medium transition-colors hover:border-[#DDD8CA]"
              >
                blackmoth.inbox@gmail.com

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.5}
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

            </div>

          </div>

          {/* Right column */}
          <div className="w-full min-w-0">
            <ContactForm />
          </div>

        </section>

      </main>

    </>
  );
}
