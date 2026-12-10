import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Daniel Gunia"
          navItems={[
            {
              name: "Start",
              href: "#home"
            },
            {
              name: "Hausmeister & Reinigung",
              href: "#services"
            },
            {
              name: "Garten & Winterdienst",
              href: "#services"
            },
            {
              name: "Erd- & Pflasterarbeiten",
              href: "#services"
            },
            {
              name: "Bau & Montage",
              href: "#services"
            }
          ]}
          cta={{
            text: "Jetzt anrufen",
            href: "tel:0176 41625877"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Daniel Gunia"
          wordmark="Daniel Gunia"
          columns={[
            {
              title: "Leistungen",
              links: [
                {
                  text: "Hausmeister & Reinigung",
                  href: "/hausmeister-reinigung"
                },
                {
                  text: "Garten & Winterdienst",
                  href: "/garten-winterdienst"
                },
                {
                  text: "Erd- & Pflasterarbeiten",
                  href: "/erd-pflasterarbeiten"
                },
                {
                  text: "Bau & Montage",
                  href: "/bau-montage"
                }
              ]
            },
            {
              title: "Navigation",
              links: [
                {
                  text: "Start",
                  href: "#home"
                },
                {
                  text: "Übersicht",
                  href: "#services"
                },
                {
                  text: "Anfrage",
                  href: "/kontakt"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "0176 41625877",
                  href: "tel:0176 41625877"
                },
                {
                  text: "danielguni@gmail.com",
                  href: "mailto:danielguni@gmail.com"
                },
                {
                  text: "Alpenstraße 34, 86825 Bad Wörishofen",
                  href: "/kontakt"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "/impressum"
                },
                {
                  text: "Datenschutz",
                  href: "/datenschutz"
                }
              ]
            }
          ]}
          copyright="© 2026 Daniel Gunia Hausmeister- & Gartenservice"
          topText="Nach oben"
        />
      </footer>
    </div>
  );
}
