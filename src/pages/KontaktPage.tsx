import { useState } from "react";
import { motion } from "motion/react";
import { Phone, MessageSquare, Clock, MapPin, Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function KontaktPage() {
  const { error, onSubmit, honeypot, sending, sent, failed } = useSiteForm();
  const [selectedService, setSelectedService] = useState("Hausmeister & Reinigung");

  return (
    <div className="relative isolate overflow-hidden bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {/* Header Tag */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-sm ring-1 ring-border"
        >
          <span className="size-2 rounded-full bg-accent" />
          <p className="truncate text-[length:var(--text-label)] leading-[1.5]">Kontakt & Anfrage</p>
        </motion.div>

        {/* H1 Title */}
        <MakroTitle
          tag="h1"
          text="Nehmen Sie Kontakt auf"
          immediate
          byLine
          delay={0.12}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[18ch] font-[family-name:var(--font-heading)] text-[length:var(--text-display)] leading-[1.25] tracking-[var(--heading-tracking)]"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.3 }}
          className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
        >
          Senden Sie uns Ihre Anfrage schnell und unkompliziert oder rufen Sie uns direkt an. Wir melden uns umgehend bei Ihnen.
        </motion.p>
      </div>

      <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] grid w-[var(--container)] grid-cols-1 items-start gap-[var(--gap)] lg:grid-cols-12">
        {/* Contact Details Column */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          className="flex flex-col gap-[var(--gap)] lg:col-span-5"
        >
          <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-deep p-[clamp(1.5rem,3vw,2.5rem)] text-white ring-1 ring-white/10 shadow-xl">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/20 blur-3xl" />
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[var(--heading-tracking)] text-white">
              Direkter Kontakt
            </h2>

            <div className="mt-[1.5rem] flex flex-col gap-[1rem]">
              <a
                href="tel:+4917641625877"
                className="group flex items-center gap-[1rem] rounded-[var(--radius-image)] bg-white/10 p-[1rem] text-white transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors group-hover:bg-deep group-hover:text-white">
                  <Phone className="size-5" />
                </div>
                <div>
                  <p className="text-[length:var(--text-small)] opacity-80">Telefon</p>
                  <p className="font-semibold text-[length:var(--text-body-lg)]">0176 41625877 anrufen</p>
                </div>
              </a>

              <a
                href="https://wa.me/4917641625877"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-[1rem] rounded-[var(--radius-image)] bg-white/10 p-[1rem] text-white transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors group-hover:bg-deep group-hover:text-white">
                  <MessageSquare className="size-5" />
                </div>
                <div>
                  <p className="text-[length:var(--text-small)] opacity-80">WhatsApp</p>
                  <p className="font-semibold text-[length:var(--text-body-lg)]">Nachricht schreiben</p>
                </div>
              </a>

              <a
                href="mailto:danielguni@gmail.com"
                className="group flex items-center gap-[1rem] rounded-[var(--radius-image)] bg-white/10 p-[1rem] text-white transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors group-hover:bg-deep group-hover:text-white">
                  <Mail className="size-5" />
                </div>
                <div>
                  <p className="text-[length:var(--text-small)] opacity-80">E-Mail</p>
                  <p className="font-semibold text-[length:var(--text-body)]">danielguni@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-[1rem] rounded-[var(--radius-image)] bg-white/10 p-[1rem] text-white">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <p className="text-[length:var(--text-small)] opacity-80">Adresse</p>
                  <p className="font-semibold text-[length:var(--text-body)]">Alpenstraße 34, 86825 Bad Wörishofen</p>
                </div>
              </div>

              <div className="flex items-center gap-[1rem] rounded-[var(--radius-image)] bg-white p-[1rem] text-[#2B2B2B] shadow-xs">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1F4A63]/10 text-[#1F4A63]">
                  <Clock className="size-5" />
                </div>
                <div>
                  <p className="text-[length:var(--text-small)] font-medium text-[#2B2B2B]/75">Öffnungszeiten</p>
                  <p className="font-semibold text-[length:var(--text-body)] text-[#2B2B2B]">Mo–Sa 8:00–17:00 Uhr</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Column */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...spring, delay: 0.2 }}
          className="lg:col-span-7"
        >
          <div className="rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground ring-1 ring-border shadow-sm">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.25] tracking-[var(--heading-tracking)]">
              Anfrage senden
            </h2>
            <p className="mt-[0.5rem] mb-[1.5rem] text-[length:var(--text-body)] text-muted-foreground">
              Füllen Sie das Formular aus. Pflichtfelder sind mit * markiert.
            </p>

            {sent ? (
              <div className="rounded-[var(--radius-image)] border border-accent bg-accent/20 p-[1.5rem] text-center">
                <CheckCircle2 className="mx-auto mb-[0.75rem] size-12 text-accent-foreground" />
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[var(--heading-tracking)]">
                  Vielen Dank für Ihre Anfrage!
                </h3>
                <p className="mt-[0.5rem] text-[length:var(--text-body)] text-muted-foreground">
                  Ihre Nachricht wurde erfolgreich übermittelt. Wir werden uns in Kürze bei Ihnen melden.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-[1.25rem]">
                {honeypot}

                {failed && (
                  <div className="flex items-center gap-[0.75rem] rounded-[var(--radius-image)] bg-destructive/10 p-[1rem] text-[length:var(--text-small)] text-destructive">
                    <AlertCircle className="size-5 shrink-0" />
                    <span>{error || "Fehler beim Senden. Bitte versuchen Sie es erneut."}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-[1.25rem] sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-[0.375rem] block text-[length:var(--text-small)] font-medium">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Ihr vollständiger Name"
                      className="w-full rounded-[var(--radius-image)] border border-border bg-background px-[1rem] py-[0.75rem] text-[length:var(--text-body)] text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="telefon" className="mb-[0.375rem] block text-[length:var(--text-small)] font-medium">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      id="telefon"
                      name="telefon"
                      required
                      placeholder="Ihre Telefonnummer"
                      className="w-full rounded-[var(--radius-image)] border border-border bg-background px-[1rem] py-[0.75rem] text-[length:var(--text-body)] text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[1.25rem] sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-[0.375rem] block text-[length:var(--text-small)] font-medium">
                      E-Mail (optional)
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder=""
                      className="w-full rounded-[var(--radius-image)] border border-border bg-background px-[1rem] py-[0.75rem] text-[length:var(--text-body)] text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="leistung" className="mb-[0.375rem] block text-[length:var(--text-small)] font-medium">
                      Gewünschte Leistung
                    </label>
                    <select
                      id="leistung"
                      name="leistung"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full rounded-[var(--radius-image)] border border-border bg-background px-[1rem] py-[0.75rem] text-[length:var(--text-body)] text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="Hausmeister & Reinigung">Hausmeister & Reinigung</option>
                      <option value="Garten & Winterdienst">Garten & Winterdienst</option>
                      <option value="Erd- & Pflasterarbeiten">Erd- & Pflasterarbeiten</option>
                      <option value="Bau & Montage">Bau & Montage</option>
                      <option value="Sonstige Anfrage">Sonstige Anfrage</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="nachricht" className="mb-[0.375rem] block text-[length:var(--text-small)] font-medium">
                    Nachricht
                  </label>
                  <textarea
                    id="nachricht"
                    name="nachricht"
                    rows={4}
                    placeholder="Beschreiben Sie kurz Ihr Vorhaben oder Ihre Anforderung..."
                    className="w-full resize-y rounded-[var(--radius-image)] border border-border bg-background px-[1rem] py-[0.75rem] text-[length:var(--text-body)] text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="text-[length:var(--text-small)] text-muted-foreground">
                  Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet. Mehr in der{" "}
                  <a href="/datenschutz" className="underline hover:text-foreground font-medium">
                    Datenschutzerklärung
                  </a>.
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary btn-lg self-start cursor-pointer inline-flex items-center gap-[0.5rem] disabled:opacity-50"
                >
                  <Send className="size-5" />
                  {sending ? "Wird gesendet..." : "Anfrage jetzt absenden"}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>

      {/* OpenStreetMap Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.3 }}
        className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)] overflow-hidden rounded-[var(--radius-card)] bg-card p-[clamp(1rem,2vw,1.5rem)] text-card-foreground ring-1 ring-border shadow-sm"
      >
        <div className="mb-[1rem] flex flex-wrap items-center justify-between gap-[1rem]">
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
              Standort & Anfahrt
            </h3>
            <p className="text-[length:var(--text-small)] text-muted-foreground">
              Alpenstraße 34, 86825 Bad Wörishofen
            </p>
          </div>
          <a
            href="https://www.openstreetmap.org/?mlat=48.0063&mlon=10.5960#map=16/48.0063/10.5960"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary btn-sm inline-flex items-center gap-[0.5rem]"
          >
            <MapPin className="size-4" />
            Größere Karte anzeigen
          </a>
        </div>
        <div className="relative w-full h-[380px] overflow-hidden rounded-[var(--radius-image)] border border-border">
          <iframe
            title="OpenStreetMap Standort Bad Wörishofen"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            marginHeight={0}
            marginWidth={0}
            src="https://www.openstreetmap.org/export/embed.html?bbox=10.5840%2C48.0000%2C10.6080%2C48.0120&amp;layer=mapnik&amp;marker=48.0063%2C10.5960"
            className="size-full border-0"
          />
        </div>
      </motion.div>
    </div>
  );
}

