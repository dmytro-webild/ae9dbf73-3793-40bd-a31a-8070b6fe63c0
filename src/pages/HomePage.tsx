import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="Daniel Gunia" />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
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
          imageSrc="https://img.b2bpic.net/free-photo/aerial-view-lush-green-lawn-bordered-by-dense-forest_1308-189497.jpg"
          imageAlt="Grüne Rasenfläche und sauberes Grundstück"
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
              imageSrc: "https://img.b2bpic.net/free-photo/man-farm-sewing-grass-with-lawn-mower_23-2148291051.jpg",
              imageAlt: "Man at farm sewing grass with lawn mower",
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
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-construction-worker-holding-tool_23-2149328045.jpg",
              imageAlt: "Bau- und Montagearbeiten",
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
                  value: "Mo–Sa 8–17 Uhr",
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
