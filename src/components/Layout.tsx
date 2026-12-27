import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";
import TransitionMovementsLogo from "@/components/kit/TransitionMovementsLogo";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Transition Movements SL"
          logoNode={<TransitionMovementsLogo variant="lockup" tone="deep" />}
          navItems={[
            {
              name: "Who We Are",
              href: "#who-are-we"
            },
            {
              name: "What We Do",
              href: "#what-we-do"
            },
            {
              name: "Philosophy",
              href: "#philosophy"
            },
            {
              name: "Services",
              href: "#finance"
            }
          ]}
          primaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="A complete delivery company investing, funding and crafting prime real estate development projects with a European focus."
          primaryButton={{
            text: "Send Inquiry",
            href: "#contact"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Who We Are",
                  href: "#who-are-we"
                },
                {
                  text: "What We Do",
                  href: "#what-we-do"
                },
                {
                  text: "Our Philosophy",
                  href: "#philosophy"
                },
                {
                  text: "Overview",
                  href: "#overview"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Finance & Investment",
                  href: "#finance"
                },
                {
                  text: "Acquisition",
                  href: "#acquisition"
                },
                {
                  text: "Development & Execution",
                  href: "#development"
                },
                {
                  text: "Management",
                  href: "#management"
                }
              ]
            }
          ]}
          wordmark="Transition Movements"
          logoNode={<TransitionMovementsLogo variant="mark" tone="deep" className="size-[clamp(3rem,6vw,5rem)] border-accent/40 p-[0.45rem]" />}
          city="Madrid"
          timeZone="Europe/Madrid"
          copyright="© 2026 Transition Movements SL. All rights reserved."
        />
      </footer>
    </div>
  );
}
