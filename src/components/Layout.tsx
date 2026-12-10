import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  const logoUrl = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796891979322-ajm3i5ta.png";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Daniel Gunia"
          logoSrc={logoUrl}
          navItems={[
            {
              name: "Start",
              href: "/"
            },
            {
              name: "Hausmeister & Reinigung",
              href: "/hausmeister-reinigung"
            },
            {
              name: "Garten & Winterdienst",
              href: "/garten-winterdienst"
            },
            {
              name: "Erd- & Pflasterarbeiten",
              href: "/erd-pflasterarbeiten"
            },
            {
              name: "Bau & Montage",
              href: "/bau-montage"
            },
            {
              name: "Kontakt",
              href: "/kontakt"
            }
          ]}
          cta={{
            text: "Jetzt anrufen",
            href: "tel:+4917641625877"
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
          logoSrc={logoUrl}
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
                  href: "/"
                },
                {
                  text: "Kontakt",
                  href: "/kontakt"
                },
                {
                  text: "Anfrage senden",
                  href: "/kontakt"
                }
              ]
            },
            {
              title: "Kontakt & Zeiten",
              links: [
                {
                  text: "0176 41625877 anrufen",
                  href: "tel:+4917641625877"
                },
                {
                  text: "WhatsApp senden",
                  href: "https://wa.me/4917641625877"
                },
                {
                  text: "Mo–Sa 8:00–17:00 Uhr",
                  href: "/kontakt"
                },
                {
                  text: "Bad Wörishofen",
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
