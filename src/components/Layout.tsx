import { Outlet } from "react-router-dom";
import SiteBackground from "@/components/backgrounds/SiteBackground";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

const VANTA_MONOGRAM = ["M18 22 L50 82 L82 22", "M32 22 L50 56 L68 22"];

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-deep text-foreground" data-button="silver" data-card="glass" data-pattern="none">
      <SiteBackground />
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="VANTA AUTOMATION"
          monogram={VANTA_MONOGRAM}
          navItems={[
            {
              name: "Overview",
              href: "/#hero"
            },
            {
              name: "The Problem",
              href: "/#problem"
            },
            {
              name: "Our Solution",
              href: "/#solution"
            },
            {
              name: "Industries",
              href: "/#industries"
            },
            {
              name: "How It Works",
              href: "/#how-it-works"
            },
            {
              name: "Features",
              href: "/#features"
            },
            {
              name: "Interactive Demo",
              href: "/#demo"
            },
            {
              name: "Objection Handling",
              href: "/objection-handling"
            }
          ]}
          primaryButton={{
            text: "Book Free Demo",
            href: "/#book-demo"
          }}
          contact={[
            {
              label: "vantaautomation.io",
              href: "https://vantaautomation.io"
            },
            {
              label: "kairossystems.inquiries@gmail.com",
              href: "mailto:kairossystems.inquiries@gmail.com"
            },
            {
              label: "Book Your Free Demo",
              href: "/#book-demo"
            },
            {
              label: "A Kairos Systems LLC Company",
              href: "/#hero"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          brand="A Kairos Systems LLC Company"
          titleHeavy="VANTA"
          titleSerif="Automation."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NufkPhRPp6NXGn3iH3dS9xiq3q/uploaded-1798453068074-btp7g719.png"
          imageAlt="Dark metallic architectural visual representing VANTA AUTOMATION"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Overview",
              href: "/#hero"
            },
            {
              label: "The Problem",
              href: "/#problem"
            },
            {
              label: "Solution",
              href: "/#solution"
            },
            {
              label: "Industries",
              href: "/#industries"
            },
            {
              label: "How It Works",
              href: "/#how-it-works"
            },
            {
              label: "Features",
              href: "/#features"
            },
            {
              label: "AI Demo",
              href: "/#demo"
            },
            {
              label: "Objection Handling",
              href: "/objection-handling"
            }
          ]}
          socialsTitle="Direct Inquiries"
          socials={[
            {
              label: "Email",
              handle: "kairossystems.inquiries@gmail.com",
              href: "mailto:kairossystems.inquiries@gmail.com"
            },
            {
              label: "Website",
              handle: "vantaautomation.io",
              href: "https://vantaautomation.io"
            }
          ]}
          buttonText="Book Your Free Demo"
          buttonHref="/#book-demo"
          legal={[
            {
              label: "Kairos Systems LLC",
              href: "/#hero"
            },
            {
              label: "Privacy Policy",
              href: "#"
            },
            {
              label: "Terms",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
