import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

function getLanguage(locale: string): "en" | "es" {
  if (locale !== "en" && locale !== "es") notFound();
  return locale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const language = getLanguage((await params).locale);
  const es = language === "es";
  return {
    title: es ? "Aviso de Privacidad | BLACKMOTH" : "Privacy Policy | BLACKMOTH",
    description: es ? "Conoce cómo BLACKMOTH recopila, utiliza y protege tu información personal." : "Learn how BLACKMOTH collects, uses and protects your personal information.",
    alternates: {
      canonical: `https://blackmoth.com.mx/${language}/privacidad`,
      languages: {
        en: "https://blackmoth.com.mx/en/privacidad",
        es: "https://blackmoth.com.mx/es/privacidad",
      },
    },
    robots: { index: false, follow: true },
  };
}

const email = "blackmoth.inbox@gmail.com";

const sections = [
  {
    title: "Información general",
    enTitle: "General information",
    es: [
      "BLACKMOTH es un estudio creativo dedicado a la producción audiovisual, fotografía y servicios creativos.",
      "Este aviso describe cómo recopilamos, utilizamos y protegemos la información proporcionada a través de nuestro sitio web.",
    ],
    en: [
      "BLACKMOTH is a creative studio specializing in audiovisual production, photography and creative services.",
      "This policy describes how we collect, use and protect information provided through our website.",
    ],
  },
  {
    title: "Información que recopilamos",
    enTitle: "Information we collect",
    es: [
      "Cuando utilizas nuestro formulario de contacto, podemos recopilar tu nombre o nombre de empresa, correo electrónico, número telefónico opcional e información relacionada con tu proyecto.",
      "También podemos procesar información técnica, como direcciones IP, identificadores de seguridad y características del navegador.",
      "No solicitamos información financiera ni datos personales sensibles.",
    ],
    en: [
      "When you use our contact form, we may collect your name or company name, email address, optional phone number and information about your project.",
      "We may also process technical information, including IP addresses, security identifiers and browser characteristics.",
      "We do not request financial information or sensitive personal data.",
    ],
  },
  {
    title: "Uso de la información",
    enTitle: "How we use your information",
    es: [
      "Utilizamos la información proporcionada para responder solicitudes, evaluar proyectos, preparar propuestas comerciales, elaborar cotizaciones y mantener comunicación con potenciales clientes.",
      "La información técnica se utiliza para proteger el sitio web, prevenir spam y detectar actividad automatizada o abusiva.",
      "No utilizamos actualmente esta información para campañas publicitarias no solicitadas ni vendemos datos personales.",
    ],
    en: [
      "We use the information provided to respond to inquiries, evaluate projects, prepare commercial proposals and quotations, and communicate with potential clients.",
      "Technical information is used to protect our website, prevent spam and detect automated or abusive activity.",
      "We do not currently use this information for unsolicited advertising campaigns or sell personal data.",
    ],
  },
  {
    title: "Servicios de terceros",
    enTitle: "Third-party services",
    es: [
      "Utilizamos servicios tecnológicos externos para operar nuestro sitio web y gestionar las solicitudes recibidas.",
      "Estos servicios incluyen Vercel para alojamiento web, Google Sheets y Gmail para gestión de información, Resend para notificaciones por correo electrónico, Cloudflare Turnstile para verificaciones de seguridad y Upstash para prevención de solicitudes abusivas.",
      "Estos proveedores pueden procesar información en servidores ubicados fuera de México, conforme a sus condiciones y políticas aplicables.",
    ],
    en: [
      "We use external technology services to operate our website and manage incoming inquiries.",
      "These services include Vercel for website hosting, Google Sheets and Gmail for information management, Resend for email notifications, Cloudflare Turnstile for security verification, and Upstash for abuse prevention.",
      "These providers may process information on servers located outside Mexico, subject to their applicable terms and policies.",
    ],
  },
  {
    title: "Seguridad y conservación",
    enTitle: "Security and retention",
    es: [
      "Implementamos medidas técnicas destinadas a proteger la información, incluyendo conexiones cifradas, validación de solicitudes, controles de acceso y mecanismos de prevención de actividad automatizada.",
      "Conservamos la información durante el tiempo necesario para atender solicitudes, gestionar proyectos y cumplir las obligaciones aplicables.",
      "Ningún sistema de almacenamiento o transmisión electrónica puede garantizar seguridad absoluta.",
    ],
    en: [
      "We implement technical measures designed to protect information, including encrypted connections, request validation, access controls and automated activity prevention.",
      "We retain information for as long as necessary to respond to inquiries, manage projects and comply with applicable obligations.",
      "No electronic storage or transmission system can guarantee absolute security.",
    ],
  },
  {
    title: "Cookies y tecnologías similares",
    enTitle: "Cookies and similar technologies",
    es: [
      "Nuestro sitio web puede utilizar cookies, almacenamiento del navegador y otras tecnologías relacionadas con su funcionamiento y seguridad.",
      "Los reproductores multimedia y servicios externos pueden utilizar tecnologías propias conforme a sus respectivas políticas de privacidad.",
      "Puedes administrar estas tecnologías mediante la configuración de tu navegador.",
      "Utilizamos Google Tag Manager para activar herramientas de analítica opcionales únicamente cuando aceptas las cookies. Puedes cambiar tu preferencia desde el enlace de preferencias de cookies del sitio. La preferencia se guarda en el navegador durante 180 días.",
    ],
    en: [
      "Our website may use cookies, browser storage and other technologies related to its functionality and security.",
      "Media players and external services may use their own technologies in accordance with their respective privacy policies.",
      "You can manage these technologies through your browser settings.",
      "We use Google Tag Manager to activate optional analytics tools only when you accept cookies. You can change your preference using the website’s cookie preferences link. Your preference is stored in your browser for 180 days.",
    ],
  },
  {
    title: "Tus derechos",
    enTitle: "Your rights",
    es: [
      "Puedes solicitar el acceso, rectificación o cancelación de tus datos personales, así como oponerte a su tratamiento, solicitar la limitación de su uso o revocar tu consentimiento cuando corresponda.",
      `Para ejercer estos derechos, puedes enviar una solicitud a ${email}, indicando el derecho que deseas ejercer y la información necesaria para identificar tu solicitud.`,
      "Las solicitudes serán atendidas conforme a los procedimientos y plazos establecidos por la legislación aplicable.",
    ],
    en: [
      "You may request access to, correction or deletion of your personal data, object to its processing, request restrictions on its use or withdraw your consent where applicable.",
      `To exercise these rights, please send a request to ${email}, specifying the right you wish to exercise and the information necessary to identify your request.`,
      "Requests will be handled in accordance with the procedures and time limits established by applicable law.",
    ],
  },
  {
    title: "Actualizaciones",
    enTitle: "Updates to this policy",
    es: [
      "Esta política puede actualizarse para reflejar cambios en nuestros servicios, tecnologías o requisitos legales.",
      "La versión vigente estará disponible en esta página.",
      "En caso de discrepancias entre ambas versiones, prevalecerá la versión en español, sin perjuicio de los derechos reconocidos por la legislación aplicable.",
    ],
    en: [
      "This policy may be updated to reflect changes in our services, technologies or legal requirements.",
      "The current version will be available on this page.",
      "In the event of discrepancies between both versions, the Spanish version will prevail, without prejudice to rights recognized by applicable law.",
    ],
  },
];


export default async function PrivacyPage({ params }: Props) {
  const language = getLanguage((await params).locale);
  setRequestLocale(language);
  const es = language === "es";
  return (
    <main className="min-h-dvh bg-[#10110F] font-inter text-[#DDD8CA] selection:bg-[#DDD8CA] selection:text-[#10110F]">
      <Navbar />

      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-32 md:px-16 md:pt-40">
        <div className="mb-16 border-b border-[#DDD8CA]/15 pb-12 md:mb-24">
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#DDD8CA]/40">
            {es ? "Legal — 01" : "Legal — 01"}
          </p>

          <h1 className="text-[clamp(3rem,7.5vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.075em]">
            {es ? "Aviso de" : "Privacy"}
            <br />
            {es ? "privacidad." : "Policy."}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <span className="text-sm text-[#DDD8CA]/50">
              {es ? "Protección de datos personales" : "Personal data protection"}
            </span>

            <span className="text-xs text-[#DDD8CA]/35">
              {es ? "Última actualización — 24 de diciembre de 2026" : "Last updated — December 24, 2026"}
            </span>
          </div>
        </div>

        <div className="grid gap-16 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside>
            <div className="lg:sticky lg:top-28">
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#DDD8CA]/35">
                {es ? "Contenido" : "Contents"}
              </p>
              <nav aria-label={es ? "Índice del documento" : "Document contents"} className="flex flex-col items-start gap-4">
                {sections.map((section, index) => (
                  <a key={section.title} href={`#section-${index + 1}`} className="border-b border-[#DDD8CA]/30 pb-1 text-sm transition-colors hover:border-[#DDD8CA]">
                    {es ? section.title : section.enTitle}
                  </a>
                ))}
              </nav>

              <div className="mt-12 hidden border-t border-[#DDD8CA]/10 pt-6 lg:block">
                <p className="mb-3 text-xs text-[#DDD8CA]/35">
                  {es ? "Consultas de privacidad" : "Privacy inquiries"}
                </p>

                <a
                  href={`mailto:${email}`}
                  className="break-all text-xs text-[#DDD8CA]/70 hover:text-[#DDD8CA]"
                >
                  {email}
                </a>
              </div>
            </div>
          </aside>

          <div className="max-w-3xl">
            <article id={language} lang={language} className="scroll-mt-28">
                <p className="mb-12 text-xs uppercase tracking-[0.2em] text-[#DDD8CA]/40">
                  {es ? "Versión en español" : "English version"}
                </p>
                <div className="space-y-12">
                  {sections.map((section, index) => (
                    <section key={section.title} id={`section-${index + 1}`} className="scroll-mt-28">
                      <h2 className="mb-5 flex items-baseline gap-4 text-xl font-medium tracking-[-0.03em] md:text-2xl">
                        <span className="text-xs tabular-nums text-[#DDD8CA]/35">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {language === "es"
                          ? section.title
                          : section.enTitle}
                      </h2>

                      <div className="space-y-4 text-sm leading-[1.9] text-[#DDD8CA]/65 md:text-base">
                        {section[language].map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </article>

            <div className="mt-20 border-t border-[#DDD8CA]/15 pt-10">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#DDD8CA]/40">
                {es ? "¿Preguntas?" : "Questions?"}
              </p>

              <a
                href={`mailto:${email}`}
                className="group inline-flex max-w-full items-center gap-3 break-all text-lg tracking-tight md:text-2xl"
              >
                {email}

                <ArrowUpRight
                  size={20}
                  strokeWidth={1.5}
                  className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-[#DDD8CA]/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-8 text-xs text-[#DDD8CA]/40 md:flex-row md:items-center md:justify-between md:px-16">
          <span>© BLACKMOTH. {es ? "Todos los derechos reservados." : "All rights reserved."}</span>

          <div className="flex flex-wrap gap-6">
            <Link
              href="/"
              className="transition-colors hover:text-[#DDD8CA]"
            >
              {es ? "Inicio" : "Home"}
            </Link>

            <Link
              href="/terminos"
              className="transition-colors hover:text-[#DDD8CA]"
            >
              {es ? "Términos y Condiciones" : "Terms & Conditions"}
            </Link>

            <Link
              href="/contact"
              className="transition-colors hover:text-[#DDD8CA]"
            >
              {es ? "Contacto" : "Contact"}
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
