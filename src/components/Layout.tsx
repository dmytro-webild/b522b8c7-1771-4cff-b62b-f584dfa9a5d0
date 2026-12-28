import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="KAIROS Trading"
          monogram={[]}
          navItems={[
            {
              name: "Overview",
              href: "/#hero"
            },
            {
              name: "Founder",
              href: "/#about"
            },
            {
              name: "AI Systems",
              href: "/#ai-automation"
            },
            {
              name: "Objection Handling",
              href: "/objection-handling"
            },
            {
              name: "Performance",
              href: "/#metrics-signature-count"
            },
            {
              name: "Contact",
              href: "/#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Institutional Access",
            href: "/#contact-form-portrait"
          }}
          contact={[
            {
              label: "kairossystems.inquiries@gmail.com",
              href: "mailto:kairossystems.inquiries@gmail.com"
            },
            {
              label: "Call us",
              href: "/#contact-form-portrait"
            },
            {
              label: "100 Wall Street, New York, NY 10005",
              href: "/#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Institutional Edge"
          titleSerif="by CHUCKY TRADES."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NufkPhRPp6NXGn3iH3dS9xiq3q/uploaded-1798453068074-btp7g719.png"
          imageAlt="CHUCKY TRADES, Founder of KAIROS Trading"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Mastery",
              href: "/#hero"
            },
            {
              label: "About Founder",
              href: "/#about"
            },
            {
              label: "AI Systems",
              href: "/#ai-automation"
            },
            {
              label: "Objection Handling",
              href: "/objection-handling"
            },
            {
              label: "Track Record",
              href: "/#metrics-signature-count"
            },
            {
              label: "Direct Inquiry",
              href: "/#contact-form-portrait"
            }
          ]}
          socialsTitle="Follow CHUCKY TRADES"
          socials={[
            {
              label: "Instagram",
              handle: "@chuckytradess",
              href: "https://www.instagram.com/chuckytradess/"
            },
            {
              label: "TikTok",
              handle: "@chuckytradess",
              href: "https://www.tiktok.com/@chuckytradess"
            },
            {
              label: "Discord",
              handle: "@chuckytradess",
              href: "https://discord.gg/RFhJfZsHz"
            }
          ]}
          buttonText="Send Inquiry"
          buttonHref="/#contact-form-portrait"
          legal={[
            {
              label: "Risk Disclaimer",
              href: "#"
            },
            {
              label: "Privacy Policy",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
