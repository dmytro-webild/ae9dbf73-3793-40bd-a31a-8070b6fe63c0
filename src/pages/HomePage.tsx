import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="Daniel Gunia" />

      {/* Top Logo Banner */}
      <div className="w-full bg-white pt-[5.25rem] pb-4 sm:pb-6 border-b border-border/40 shadow-xs">
        <div className="w-full max-w-[900px] mx-auto px-4 flex justify-center items-center">
          <a href="/" title="Daniel Gunia Hausmeister- & Gartenservice" className="block w-full max-w-[650px] mx-auto">
            <div className="relative w-full aspect-[3.2/1] overflow-hidden">
              <img
                src="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796891979322-ajm3i5ta.png"
                alt="Daniel Gunia Hausmeister- & Gartenservice Logo"
                className="absolute max-w-none w-[119%] h-auto left-[-9.5%] top-[-9.5%] object-contain"
                loading="eager"
              />
            </div>
          </a>
        </div>
      </div>

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent pt-[clamp(2.5rem,4vw,4rem)]"
          tag="Zuverlässig & Termintreu"
          title="Hausmeister-, Garten- und Bauservice"
          description="Fachgerechte Objektbetreuung, Gartenpflege, Erdarbeiten und Montage im Unterallgäu. Ihr Partner in Bad Wörishofen."
          primaryButton={{
            text: "Anfrage senden",
            href: "/kontakt",
          }}
          secondaryButton={{
            text: "Jetzt anrufen",
            href: "tel:+4917641625877",
          }}
          imageSrc="https://img.b2bpic.net/free-photo/city-park_1127-3451.jpg"
          imageAlt="city park"
          introDelay={1.2}
          kpis={[
            {
              label: "Einsatzgebiet",
              value: "86825",
            },
            {
              label: "Erreichbarkeit",
              value: "Mo–Sa",
            },
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Leistungen"
          title="Unsere Arbeitsbereiche im Überblick"
          description="Alle Gewerke für Ihre Immobilie in Bad Wörishofen und Umgebung aus einer Hand."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/bush-pruning-with-hedge-trimmer_342744-536.jpg"
          items={[
            {
              tag: "Gebäude & Pflege",
              title: "Hausmeister & Reinigung",
              description: "Hausmeisterdienst, Objektbetreuung sowie fachgerechte Dach- und Dachrinnenreinigung.",
              href: "/hausmeister-reinigung",
              ctaText: "Mehr erfahren",
            },
            {
              tag: "Grün & Winter",
              title: "Garten & Winterdienst",
              description: "Garten- und Grünflächenpflege sowie zuverlässiger Winterdienst (Räum- und Streudienst).",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796891979324-9fou91b0.png",
              imageAlt: "Rasentraktor mit Schneeschild für den Winterdienst in Bad Wörishofen",
              href: "/garten-winterdienst",
              ctaText: "Mehr erfahren",
            },
            {
              tag: "Erde & Pflaster",
              title: "Erd- & Pflasterarbeiten",
              description: "Bagger- und Erdbewegungsarbeiten sowie Pflasterarbeiten im Gartenbereich.",
              href: "/erd-pflasterarbeiten",
              ctaText: "Mehr erfahren",
            },
            {
              tag: "Bau & Montage",
              title: "Bau & Montage",
              description: "Trockenbau, Bodenleger, Montage von Baufertigteilen, Abbruch, Gerüst-Montage & Kleintransporte.",
              imageSrc: "https://img.b2bpic.net/free-photo/heavy-machinery-used-construction-industry-engineering_23-2151307779.jpg",
              imageAlt: "Heavy machinery used in construction industry and engineering",
              href: "/bau-montage",
              ctaText: "Mehr erfahren",
            },
            {
              title: "Erreichbarkeit",
              description: "Ihr direkter Ansprechpartner in Bad Wörishofen und Umgebung.",
              rows: [
                {
                  label: "Telefon",
                  value: "0176 41625877 anrufen",
                  href: "tel:+4917641625877",
                },
                {
                  label: "WhatsApp",
                  value: "Nachricht schreiben",
                  href: "https://wa.me/4917641625877",
                  target: "_blank",
                },
                {
                  label: "Öffnungszeiten",
                  value: "Mo–Sa 8:00–17:00 Uhr",
                },
              ],
            },
            {
              title: "Einsatzort",
              description: "Fachgerechte Ausführung direkt vor Ort im Allgäu.",
              value: "86825",
              valueLabel: "Bad Wörishofen",
            },
          ]}
        />
      </div>
    </>
  );
}
