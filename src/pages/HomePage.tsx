import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="Daniel Gunia"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Zuverlässig & Termintreu"
          title="Hausmeister, Garten- und Bauservice"
          description="Fachgerechte Pflege, Erdarbeiten und Montage im Unterallgäu. Ihr Ansprechpartner in Bad Wörishofen."
          primaryButton={{
            text: "Anfrage senden",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/aerial-view-lush-green-lawn-bordered-by-dense-forest_1308-189497.jpg"
          imageAlt="aerial view of green lawn and forest"
          introDelay={1.2}
          kpis={[
            {
              label: "Einsatzgebiet",
              value: "86825"
            },
            {
              label: "Erreichbarkeit",
              value: "Mo–Sa"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Leistungen"
          title="Unsere Arbeitsbereiche im Überblick"
          description="Alle Gewerke für Ihre Immobilie in Bad Wörishofen aus einer Hand."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/full-shot-man-driving-lawn-mower_23-2149382194.jpg"
          items={[
            {
              tag: "Gebäude & Pflege",
              title: "Hausmeister & Reinigung",
              description: "Hausmeisterdienst, Objektbetreuung sowie Dach- und Dachrinnenreinigung.",
              tags: [
                "Objektbetreuung",
                "Dachrinnen"
              ]
            },
            {
              title: "Garten & Winterdienst",
              description: "Gartenpflege, Grünflächenbetreuung sowie professioneller Räum- und Streudienst.",
              imageSrc: "https://img.b2bpic.net/free-photo/carpenter-process-professional-tool-precision-drilling-wood_169016-12935.jpg",
              imageAlt: "wooden bench on checkered stone patio"
            },
            {
              title: "Erd- & Pflasterarbeiten",
              description: "Bagger- und Erdbewegungsarbeiten sowie Pflasterarbeiten im Gartenbereich.",
              tags: [
                "Baggerarbeiten",
                "Pflasterbau"
              ]
            },
            {
              title: "Bau & Montage",
              description: "Trockenbau, Bodenlegerarbeiten, Montage von Baufertigteilen und Abbruch.",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-construction-worker-holding-tool_23-2149328045.jpg",
              imageAlt: "Full shot construction worker holding tool"
            },
            {
              title: "Erreichbarkeit",
              description: "Ihr direkter Ansprechpartner in Bad Wörishofen und Umgebung.",
              rows: [
                {
                  label: "Telefon",
                  value: "Direktruf"
                },
                {
                  label: "WhatsApp",
                  value: "Verfügbar"
                },
                {
                  label: "Öffnungszeiten",
                  value: "Mo–Sa 8–17"
                }
              ]
            },
            {
              title: "Einsatzort",
              description: "Fachgerechte Ausführung direkt vor Ort im Allgäu.",
              value: "86825",
              valueLabel: "Bad Wörishofen"
            }
          ]}
        />
      </div>
    </>
  );
}
