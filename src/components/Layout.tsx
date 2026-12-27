import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Transition Movements"
          navItems={[
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Capabilities",
              href: "#gallery"
            },
            {
              name: "Results",
              href: "#metrics"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Send Inquiry",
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
          description="Ready to build your next innovative project with us? Partner with Transition Movements SL for AI-driven construction management and smarter infrastructure solutions."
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
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Gallery",
                  href: "#gallery"
                },
                {
                  text: "Metrics",
                  href: "#metrics"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "X",
                  href: "#"
                },
                {
                  text: "GitHub",
                  href: "#"
                }
              ]
            }
          ]}
          wordmark="Transition Movements SL"
          city="Madrid"
          timeZone="Europe/Madrid"
          copyright="© 2026 Transition Movements SL. All rights reserved."
        />
      </footer>
    </div>
  );
}
