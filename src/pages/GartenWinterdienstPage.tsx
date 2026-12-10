import { motion } from "motion/react";
import { CheckCircle2, Phone, Send } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function GartenWinterdienstPage() {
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
          <p className="truncate text-[length:var(--text-label)] leading-[1.5]">Grün & Winter</p>
        </motion.div>

        {/* H1 Title */}
        <MakroTitle
          tag="h1"
          text="Garten- & Winterdienst"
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
          Professionelle Grünflächenpflege im Sommer und verlässlicher Räum- und Streudienst im Winter in Bad Wörishofen.
        </motion.p>
      </div>

      {/* Services Grid */}
      <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] grid w-[var(--container)] grid-cols-1 gap-[var(--gap)] md:grid-cols-2">
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ ...spring, delay: 0.1 }}
          className="relative isolate flex flex-col justify-between rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground ring-1 ring-border shadow-sm transition-all duration-300 hover:shadow-md"
        >
          <div>
            <div className="mb-[1.5rem] flex size-12 items-center justify-center rounded-[var(--radius-image)] bg-primary/10 text-primary">
              <CheckCircle2 className="size-6 text-primary" />
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[var(--heading-tracking)] text-balance">
              Garten- und Grünflächenpflege
            </h2>
            <p className="mt-[0.75rem] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground text-balance">
              Fachgerechte Instandhaltung von privaten Gärten und gewerblichen Außenanlagen. Wir bieten fachmännischen Rasenschnitt, Form- und Verjüngungsschnitt an Hecken, Laubentfernung sowie die nachhaltige Pflege von Beeten und Grünstreifen für ein makelloses Erscheinungsbild.
            </p>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ ...spring, delay: 0.2 }}
          className="relative isolate flex flex-col justify-between rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground ring-1 ring-border shadow-sm transition-all duration-300 hover:shadow-md"
        >
          <div>
            <div className="mb-[1.5rem] flex size-12 items-center justify-center rounded-[var(--radius-image)] bg-accent/20 text-accent-foreground">
              <CheckCircle2 className="size-6 text-accent-foreground" />
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[var(--heading-tracking)] text-balance">
              Winterdienst (Räum- und Streudienst)
            </h2>
            <p className="mt-[0.75rem] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground text-balance">
              Pünktliche Schneeräumung und Streudienst bei Frost und Eisglätte. Wir halten Gehwege, Zufahrten, Parkplätze und Treppenanlagen im Rahmen der gesetzlichen Verkehrssicherungspflicht verlässlich frei und sicher befahr- sowie begehbar.
            </p>
          </div>
          <div className="relative mt-[1.5rem] overflow-hidden rounded-[var(--radius-image)] border border-border/50">
            <img
              src="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796891979324-9fou91b0.png"
              alt="Rasentraktor mit Schneeschild für den Winterdienst in Bad Wörishofen"
              className="h-[220px] sm:h-[260px] w-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.article>
      </div>

      {/* Call to Action Banner */}
      <div className="mx-auto mt-[clamp(3rem,6vw,5rem)] w-[var(--container)]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ ...spring, delay: 0.3 }}
          className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-deep p-[clamp(2rem,4vw,3.5rem)] text-center text-white ring-1 ring-white/10 shadow-xl"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/20 blur-3xl" />
          <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.25] tracking-[var(--heading-tracking)] text-white text-balance">
            Jetzt Angebot für Garten- oder Winterdienst anfragen!
          </h3>
          <p className="mx-auto mt-[0.75rem] max-w-[30rem] text-[length:var(--text-body-lg)] leading-[1.5] text-white/80 text-balance">
            Wir freuen uns auf Ihre Kontaktaufnahme – ob per Anfrageformular oder direkt per Telefon.
          </p>
          <div className="mt-[2rem] flex flex-wrap items-center justify-center gap-[1rem]">
            <a href="/kontakt" className="btn-primary btn-lg inline-flex items-center gap-[0.5rem]">
              <Send className="size-5" />
              Anfrage senden
            </a>
            <a href="tel:+4917641625877" className="btn-secondary btn-lg bg-card inline-flex items-center gap-[0.5rem]">
              <Phone className="size-5" />
              Jetzt anrufen
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

