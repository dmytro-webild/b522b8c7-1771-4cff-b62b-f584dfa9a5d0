import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutFounderKairos from "@/components/sections/about/AboutFounderKairos";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import MetricsSignatureCount from "@/components/sections/metrics/MetricsSignatureCount";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="KAIROS TRADING"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="KAIROS TRADING"
          title="CHUCKY TRADES"
          serifTitle="Institutional Market Edge"
          primaryButton={{
            text: "Call Chucky",
            href: "#contact-form-portrait"
          }}
          secondaryButton={{
            text: "Inquire",
            href: "#contact-form-portrait"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NufkPhRPp6NXGn3iH3dS9xiq3q/uploaded-1798449806901-bfy1s58z.png"
          imageAlt="CHUCKY TRADES"
          marquee={[
            "For others trading is a gamble",
            "For us it is precise strategy"
          ]}
          ariaLabel="Hero introduction"
        />
      </div>

      <div id="about" data-webild-section="AboutFounderKairos" data-webild-section-id="AboutFounderKairos-1" data-section="about">
        <AboutFounderKairos
          eyebrow="FOUNDER & CEO"
          headlinePrimary="ABOUT THE"
          headlineAccent="FOUNDER"
          lead="I'm the founder of KAIROS Systems LLC, driven by a vision to bring artificial intelligence, automation, and innovative technology together to transform the way people work, build, and grow."
          paragraphs={[
            "I believe technology should do more than make life easier. It should eliminate unnecessary work, create opportunities, and give people the freedom to focus on what matters most.",
            "My approach combines entrepreneurial thinking, forward-thinking technology, and a passion for building intelligent systems that deliver real value."
          ]}
          principlePrefix="KAIROS was created around one principle:"
          principleHighlight="Your time is your greatest asset. Use it wisely."
          closingParagraph="I'm building more than a business. I'm building an ecosystem of intelligent AI tools, automated workflows, and innovative solutions designed to empower entrepreneurs, businesses, and the next generation of digital creators."
          closingStatement="The future isn't something we wait for. It's something we build."
          signature="Founder & CEO — KAIROS Systems LLC"
          featurePanelLines={[
            "BUILDING TOMORROW.",
            "AUTOMATING TODAY."
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NufkPhRPp6NXGn3iH3dS9xiq3q/uploaded-1798452300764-scjjlzdc.png"
          imageAlt="Founder and CEO of KAIROS Systems LLC in a black turtleneck and blazer"
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="Mastered market precision and execution across every global session."
          statementEmphasis={[
            "precision",
            "execution"
          ]}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-portrait-bearded-male-dressed-blue-jacket-grey-vignette-background_613910-20105.jpg",
              imageAlt: "Studio portrait of bearded male dressed in a blue jacket over grey vignette background.",
              caption: "2024 · London Open Briefing",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NufkPhRPp6NXGn3iH3dS9xiq3q/uploaded-1798449806512-enjsq8xe.jpg",
              imageAlt: "",
              caption: "2024 · New York Pre-Market",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-executives-working-out-business-strategy-period_1098-19136.jpg",
              imageAlt: "Top executives working out business strategy for the next period",
              caption: "2024 · Strategic Partner Forum",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-hipster-male-dressed-suit-sunglasses-dark-grey-background_613910-12487.jpg",
              imageAlt: "A stylish bearded hipster male dressed in a suit and sunglasses over dark grey background.",
              caption: "2024 · Risk Architecture Audit",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-attractive-male-black-dark-classic-modern-suit-with-beard-blue-space_140725-12737.jpg",
              imageAlt: "A front view young attractive male in black dark classic modern suit with beard on the blue space",
              caption: "2025 · Tokyo Volatility Window",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-dissatisfied-handsome-male-suit-standing-white-background_179666-26675.jpg",
              imageAlt: "Front view dissatisfied handsome male in suit standing on white background",
              caption: "2025 · Macro Liquidity Review",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cropped-portrait-relaxed-man-resting-while-sitting-chair-office-smiling-camera-putting-hands-together-isolated-gray_171337-643.jpg",
              imageAlt: "Cropped portrait of relaxed man resting while sitting on chair in office and smiling on camera putting hands together, isolated over gray",
              caption: "2025 · Zurich Private Summit",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-business-leader-browsing-online-resources-using-gadgets_1163-5340.jpg",
              imageAlt: "Male business leader browsing online resources using gadgets",
              caption: "2025 · Frankfurt Central Close",
              orientation: "landscape"
            }
          ]}
        />
      </div>

      <div id="metrics-signature-count" data-webild-section="MetricsSignatureCount" data-webild-section-id="MetricsSignatureCount-1" data-section="metrics-signature-count">
        <MetricsSignatureCount
          title="PERFORMANCE"
          serifTitle="Commitment to Edge"
          description="Institutional rigor applied to every trade through strict discipline and elite market execution."
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Adherence to discipline"
            },
            {
              value: 24,
              suffix: "/7",
              label: "Active market analysis"
            },
            {
              value: 100,
              suffix: "%",
              label: "Proprietary methodology"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="KAIROS Trading"
          heavyTitle="Proven"
          serifTitle="Market Edge"
          items={[
            {
              quote: "KAIROS changed how I view market execution entirely. Pure precision.",
              name: "Ryan Coleman",
              role: "Private Investor",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-brutal-bearded-macho-male-dressed-suit-dark-grey-background_613910-1524.jpg",
              imageAlt: "Portrait of brutal bearded macho male dressed in a suit over dark grey background."
            },
            {
              quote: "The institutional framework gave me clarity during high volatility sessions.",
              name: "Jessica Hughes",
              role: "Portfolio Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-smiling-close-up_23-2148336937.jpg",
              imageAlt: "Business woman smiling close up"
            },
            {
              quote: "CHUCKY TRADES provides unmatched market structure analysis and execution detail.",
              name: "Caleb Fletcher",
              role: "Proprietary Trader",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-stylish-bearded-man-with-hairstyle-elegant-retro-gray-suit-bow-tie-posing-studio-isolated-gray-background_613910-20001.jpg",
              imageAlt: "Smiling stylish bearded man with hairstyle in an elegant retro gray suit and bow tie, posing in a studio. Isolated on a gray background."
            },
            {
              quote: "Flawless risk control strategy and institutional liquidity concepts.",
              name: "Natalie Ramirez",
              role: "Macro Strategist",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-lady-trench-coat-standing-mysteriously-looking-camera_574295-5518.jpg",
              imageAlt: "Portrait of beautiful lady in trench coat standing and mysteriously looking in camera"
            },
            {
              quote: "Transformed my timing on major index moves completely. Remarkable methodology.",
              name: "Connor Price",
              role: "Active FX Trader",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-16027.jpg",
              imageAlt: "Portrait of bearded black man in a wool suit."
            },
            {
              quote: "Refined my execution and disciplined risk management across macro assets.",
              name: "Holly Webb",
              role: "Capital Allocator",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-successful-female-leader-wearing-glasses_1262-18003.jpg",
              imageAlt: "man and woman standing together"
            },
            {
              quote: "The level of market insight and order flow precision is second to none.",
              name: "Dominic Cross",
              role: "Equity Trader",
              imageSrc: "https://img.b2bpic.net/free-photo/studio-shoot-styilish-attractive-man-checkered-suit-glasses-pink-shirt-he-put-one-hand-his-pocket_613910-21618.jpg",
              imageAlt: "Studio shoot of styilish attractive man in checkered suit, glasses and pink shirt. He put one hand to his pocket."
            }
          ]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Common"
          titleSerif="Inquiries"
          description="Everything you need to know about working with CHUCKY TRADES."
          linkText="Inquire directly"
          items={[
            {
              title: "How do we start working together?",
              description: "Use the contact form or call directly to verify fit."
            },
            {
              title: "Is trading risky?",
              description: "Professional discipline manages risk, but exposure is always inherent."
            },
            {
              title: "What is the KAIROS edge?",
              description: "Institutional methodology, absolute discipline, and zero emotion."
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="KAIROS"
          serifTitle="Direct Inquiries"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel"
            },
            {
              name: "message",
              label: "Market Inquiry",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Inquiry"
          successText="Your inquiry is received. CHUCKY TRADES will contact you shortly."
          sendingText="Transmitting..."
          errorText="Submission failed. Please call directly or try again."
        />
      </div>
    </>
  );
}
