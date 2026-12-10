import { motion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function DatenschutzPage() {
  return (
    <div className="relative isolate overflow-hidden bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] max-w-4xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="w-full rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,4vw,3.5rem)] text-card-foreground ring-1 ring-border shadow-sm"
        >
          <MakroTitle
            tag="h1"
            text="Datenschutzerklärung"
            immediate
            delay={0.1}
            className="mb-[2rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
          />

          <div className="flex flex-col gap-[1.5rem] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
            <div>
              <h2 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                1. Datenschutz auf einen Blick
              </h2>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
            </div>

            <div>
              <h2 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                2. Verantwortliche Stelle
              </h2>
              <p className="font-semibold text-foreground">Daniel Gunia Hausmeister- & Gartenservice</p>
              <p>Alpenstraße 34</p>
              <p>86825 Bad Wörishofen</p>
              <p>Telefon: 0176 41625877</p>
              <p>E-Mail: danielguni@gmail.com</p>
            </div>

            <div>
              <h2 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                3. Datenerfassung auf unserer Website
              </h2>
              <p className="mb-[0.25rem] font-medium text-foreground">Kontaktformular & Anfrage</p>
              <p>
                Wenn Sie uns per Kontaktformular oder E-Mail Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
            </div>

            <div className="border-t border-border pt-[1rem]">
              <h2 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                4. Ihre Rechte
              </h2>
              <p>
                Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

