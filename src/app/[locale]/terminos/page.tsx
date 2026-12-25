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
    title: es ? "Términos y Condiciones | BLACKMOTH" : "Terms & Conditions | BLACKMOTH",
    description: es ? "Términos y condiciones que regulan el uso del sitio web de BLACKMOTH." : "Terms and conditions governing the use of the BLACKMOTH website.",
    alternates: {
      canonical: `https://blackmoth.com.mx/${language}/terminos`,
      languages: {
        en: "https://blackmoth.com.mx/en/terminos",
        es: "https://blackmoth.com.mx/es/terminos",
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
      "Este sitio web tiene como finalidad presentar nuestro trabajo, portafolio, servicios profesionales y medios de contacto.",
      "El acceso y utilización del sitio están sujetos a estos términos y a la legislación aplicable.",
    ],
    en: [
      "BLACKMOTH is a creative studio specializing in audiovisual production, photography and creative services.",
      "This website is intended to showcase our work, portfolio, professional services and contact information.",
      "Access to and use of this website are subject to these terms and applicable law.",
    ],
  },
  {
    title: "Propiedad intelectual",
    enTitle: "Intellectual property",
    es: [
      "Las fotografías, videos, piezas audiovisuales, textos, diseños, elementos gráficos e identidad visual presentes en este sitio están protegidos por la legislación aplicable en materia de propiedad intelectual.",
      "Los derechos corresponden a BLACKMOTH o a sus respectivos titulares, según la naturaleza de cada contenido y los acuerdos aplicables.",
      "Salvo autorización expresa o excepción legal aplicable, queda prohibida la reproducción, modificación, distribución, publicación o explotación comercial de los contenidos protegidos.",
      "El acceso al sitio no implica la concesión de licencias ni la transferencia de derechos de propiedad intelectual.",
    ],
    en: [
      "Photographs, videos, audiovisual works, texts, designs, graphic elements and visual identity displayed on this website are protected by applicable intellectual property laws.",
      "Rights belong to BLACKMOTH or their respective rights holders, depending on the nature of each work and applicable agreements.",
      "Unless expressly authorized or permitted by applicable law, reproduction, modification, distribution, publication or commercial exploitation of protected content is prohibited.",
      "Access to this website does not constitute a license or transfer of intellectual property rights.",
    ],
  },
  {
    title: "Portafolio y marcas",
    enTitle: "Portfolio and trademarks",
    es: [
      "Nuestro portafolio puede incluir proyectos comerciales, colaboraciones creativas, producciones independientes y trabajos editoriales.",
      "Las marcas y logotipos de terceros pertenecen a sus respectivos titulares.",
      "La presentación de estos elementos no implica necesariamente patrocinio, representación oficial ni una relación comercial vigente.",
    ],
    en: [
      "Our portfolio may include commercial projects, creative collaborations, independent productions and editorial work.",
      "Third-party trademarks and logos belong to their respective owners.",
      "Displaying these elements does not necessarily imply sponsorship, official representation or an ongoing commercial relationship.",
    ],
  },
  {
    title: "Contratación de servicios",
    enTitle: "Service agreements",
    es: [
      "El envío de una solicitud mediante nuestro formulario de contacto no constituye una contratación, aceptación de presupuesto ni reserva de fechas.",
      "Los precios, alcances, entregables, fechas de producción, revisiones, condiciones de pago, cancelaciones y derechos de uso se establecerán mediante acuerdos específicos con cada cliente.",
      "Estos términos no sustituyen los contratos individuales de prestación de servicios ni limitan los derechos irrenunciables de los consumidores.",
    ],
    en: [
      "Submitting an inquiry through our contact form does not constitute a service agreement, acceptance of a quotation or date reservation.",
      "Pricing, scope, deliverables, production dates, revisions, payment conditions, cancellations and usage rights will be established through specific agreements with each client.",
      "These terms do not replace individual service agreements or restrict non-waivable consumer rights.",
    ],
  },
  {
    title: "Uso del sitio web",
    enTitle: "Website use",
    es: [
      "El sitio deberá utilizarse de manera lícita, respetando los derechos de terceros y su funcionamiento.",
      "No está permitido enviar spam, contenido fraudulento o ilícito mediante nuestros formularios, interferir con la infraestructura del sitio ni intentar acceder sin autorización a sistemas restringidos.",
      "La extracción automatizada no autorizada de contenidos protegidos para fines comerciales o entrenamiento de sistemas de inteligencia artificial queda prohibida, salvo cuando la legislación aplicable disponga lo contrario.",
    ],
    en: [
      "The website must be used lawfully, respecting third-party rights and its functionality.",
      "Submitting spam, fraudulent or unlawful content through our forms, interfering with website infrastructure or attempting unauthorized access to restricted systems is prohibited.",
      "Unauthorized automated extraction of protected content for commercial purposes or artificial intelligence training is prohibited, except where otherwise permitted by applicable law.",
    ],
  },
  {
    title: "Disponibilidad y servicios externos",
    enTitle: "Availability and external services",
    es: [
      "El sitio puede experimentar interrupciones temporales debido a mantenimiento, actualizaciones o fallas técnicas.",
      "Podemos utilizar mecanismos de seguridad y limitación de solicitudes para proteger nuestra infraestructura.",
      "Los enlaces y servicios externos están sujetos a sus propias condiciones de uso y políticas de privacidad.",
    ],
    en: [
      "The website may experience temporary interruptions due to maintenance, updates or technical failures.",
      "We may use security and rate-limiting mechanisms to protect our infrastructure.",
      "External links and services are subject to their own terms of use and privacy policies.",
    ],
  },
  {
    title: "Privacidad",
    enTitle: "Privacy",
    es: [
      "El tratamiento de la información recopilada mediante este sitio se describe en nuestra política de privacidad.",
      "Puedes consultar dicho documento para conocer cómo utilizamos tu información y los mecanismos disponibles para ejercer tus derechos.",
    ],
    en: [
      "The processing of information collected through this website is described in our Privacy Policy.",
      "You may consult that document to learn how we use your information and the available mechanisms for exercising your rights.",
    ],
    privacyLink: true,
  },
  {
    title: "Responsabilidad",
    enTitle: "Liability",
    es: [
      "La información presentada en el sitio tiene una finalidad informativa y comercial.",
      "Los resultados de cada proyecto dependerán de sus características, condiciones y acuerdos específicos.",
      "BLACKMOTH no garantiza resultados comerciales específicos por el solo hecho de contratar servicios creativos.",
      "Ninguna disposición de estos términos pretende excluir responsabilidades que legalmente no puedan limitarse.",
    ],
    en: [
      "Information presented on this website is intended for informational and commercial purposes.",
      "The results of each project will depend on its characteristics, conditions and specific agreements.",
      "BLACKMOTH does not guarantee specific commercial outcomes solely as a result of engaging creative services.",
      "Nothing in these terms is intended to exclude liability that cannot legally be limited.",
    ],
  },
  {
    title: "Legislación aplicable",
    enTitle: "Applicable law",
    es: [
      "Estos términos se interpretarán conforme a la legislación aplicable de los Estados Unidos Mexicanos.",
      "Cualquier controversia será atendida preferentemente mediante comunicación directa, sin perjuicio de los derechos y mecanismos legales correspondientes.",
    ],
    en: [
      "These terms shall be interpreted in accordance with the applicable laws of the United Mexican States.",
      "Any dispute should preferably be addressed through direct communication, without prejudice to applicable legal rights and remedies.",
    ],
  },
  {
    title: "Actualizaciones",
    enTitle: "Updates to these terms",
    es: [
      "BLACKMOTH podrá actualizar estos términos para reflejar cambios en el sitio, sus servicios o requisitos legales.",
      "La versión vigente estará disponible en esta página.",
      "En caso de discrepancias entre ambas versiones, prevalecerá la versión en español, sin perjuicio de los derechos reconocidos por la legislación aplicable.",
    ],
    en: [
      "BLACKMOTH may update these terms to reflect changes to the website, its services or legal requirements.",
      "The current version will be available on this page.",
      "In the event of discrepancies between both versions, the Spanish version will prevail, without prejudice to rights recognized by applicable law.",
    ],
  },
];

export default async function TermsPage({ params }: Props) {
  const language = getLanguage((await params).locale);
  setRequestLocale(language);
  const es = language === "es";
  return (
    <main className="min-h-dvh bg-[#10110F] font-inter text-[#DDD8CA] selection:bg-[#DDD8CA] selection:text-[#10110F]">
      <Navbar />

      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-32 md:px-16 md:pt-40">
        <div className="mb-16 border-b border-[#DDD8CA]/15 pb-12 md:mb-24">
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#DDD8CA]/40">
            Legal — 02
          </p>

          <h1 className="text-[clamp(3rem,7.5vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.075em]">
            {es ? "Términos y" : "Terms &"}
            <br />
            {es ? "condiciones." : "Conditions."}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <span className="text-sm text-[#DDD8CA]/50">
              {es ? "Condiciones de uso del sitio web" : "Website terms of use"}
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
                  {es ? "Consultas legales" : "Legal inquiries"}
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

          <div className="min-w-0 max-w-3xl">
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
                        {section.privacyLink && (
                          <Link href="/privacidad" className="inline-flex items-center gap-2 border-b border-[#DDD8CA]/30 pb-1 text-[#DDD8CA]">
                            {es ? "Consultar aviso de privacidad" : "Read our Privacy Policy"}
                            <ArrowUpRight size={14} />
                          </Link>
                        )}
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
              href="/privacidad"
              className="transition-colors hover:text-[#DDD8CA]"
            >
              {es ? "Aviso de Privacidad" : "Privacy Policy"}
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
