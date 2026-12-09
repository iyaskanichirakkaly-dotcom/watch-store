import type { Metadata } from "next";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/lib/site";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact Atelier" };

const CHANNELS = [
  { icon: "call", label: "Telephone", value: SITE.phoneDisplay, href: SITE.phoneHref, mono: true },
  { icon: "photo_camera", label: "Instagram", value: SITE.instagramHandle, href: SITE.instagramUrl, external: true },
  { icon: "mail", label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, breakAll: true },
  { icon: "chat", label: "WhatsApp Orders", value: SITE.whatsappDisplay, href: `https://wa.me/${SITE.whatsappNumber}`, external: true, mono: true },
];

export default function ContactPage() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section">
      <PageHeader
        eyebrow="Private Client Services"
        title="Contact Atelier"
        description="Reach our horology specialists for bespoke inquiries, strap fittings, or private viewing appointments."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-on-surface">Send an Inquiry</h2>
          <ContactForm />
        </section>

        <aside className="lg:col-span-5">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline-variant pb-gutter-md">
              Direct Channels
            </h2>
            {CHANNELS.map((c) => (
              <div key={c.label} className="flex items-start gap-gutter-md">
                <Icon name={c.icon} className="text-[20px] text-light-on-surface mt-0.5" />
                <div className="min-w-0">
                  <span className="font-body text-label-md uppercase tracking-widest text-light-on-surface-variant block">{c.label}</span>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${c.mono ? "font-mono" : "font-body"} text-title-md text-light-on-surface hover:underline ${c.breakAll ? "break-all" : ""}`}
                  >
                    {c.value}
                  </a>
                </div>
              </div>
            ))}
          </article>
        </aside>
      </div>
    </div>
  );
}
