import { motion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ImpressumPage() {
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
            text="Impressum"
            immediate
            delay={0.1}
            className="mb-[2rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
          />

          <div className="flex flex-col gap-[1.5rem] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
            <div>
              <h2 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                Angaben gemäß § 5 TMG
              </h2>
              <p className="font-semibold text-foreground">Daniel Gunia Hausmeister- & Gartenservice</p>
              <p>Alpenstraße 34</p>
              <p>86825 Bad Wörishofen</p>
            </div>

            <div>
              <h2 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                Kontakt
              </h2>
              <p>Telefon: 0176 41625877</p>
              <p>E-Mail: danielguni@gmail.com</p>
            </div>

            <div>
              <h2 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
              </h2>
              <p>Daniel Gunia</p>
              <p>Alpenstraße 34</p>
              <p>86825 Bad Wörishofen</p>
            </div>

            <div className="border-t border-border pt-[1rem]">
              <h3 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                Haftung für Inhalte
              </h3>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </div>

            <div className="border-t border-border pt-[1rem]">
              <h3 className="mb-[0.5rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-foreground">
                Haftung für Links
              </h3>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

