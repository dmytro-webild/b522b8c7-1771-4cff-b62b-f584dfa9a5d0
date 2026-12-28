import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutFounderKairos from "@/components/sections/about/AboutFounderKairos";
import AiAutomationSystems3D from "@/components/sections/features/AiAutomationSystems3D";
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

      <div id="ai-automation" data-webild-section="AiAutomationSystems3D" data-webild-section-id="AiAutomationSystems3D-1" data-section="ai-automation">
        <AiAutomationSystems3D
          ctaHref="#contact-form-portrait"
          founderHref="#about"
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
              imageAlt: "london financial district skyline at dawn",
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
              imageSrc: "https://img.b2bpic.net/free-photo/glass-skyscrapers-reflect-city-life-dusk-generated-by-ai_188544-28011.jpg",
              imageAlt: "Glass skyscrapers reflect city life at dusk generated by AI",
              caption: "2024 · Strategic Partner Forum",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-coding-software-tablet-server-room_482257-118186.jpg",
              imageAlt: "Close up of coding software on tablet in server room",
              caption: "2024 · Risk Architecture Audit",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/blue-light-optic-fiber_23-2148779316.jpg",
              imageAlt: "Blue light optic fiber",
              caption: "2025 · Tokyo Volatility Window",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241203.jpg",
              imageAlt: "Modern and equipped computer lab",
              caption: "2025 · Macro Liquidity Review",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-entrepreneur-holding-tablet-computer-with-marketing-statistics-screen-multiethnic-businesspeople-working-marketing-project-sharing-paper-with-company-turnover-business-meeting_482257-37046.jpg",
              imageAlt: "Closeup of entrepreneur holding tablet computer with marketing statistics on screen. Multiethnic businesspeople working ",
              caption: "2025 · Zurich Private Summit",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150165975.jpg",
              imageAlt: "Representation of user experience and interface design",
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
              role: "Private Investor"
            },
            {
              quote: "The institutional framework gave me clarity during high volatility sessions.",
              name: "Jessica Hughes",
              role: "Portfolio Manager"
            },
            {
              quote: "CHUCKY TRADES provides unmatched market structure analysis and execution detail.",
              name: "Caleb Fletcher",
              role: "Proprietary Trader"
            },
            {
              quote: "Flawless risk control strategy and institutional liquidity concepts.",
              name: "Natalie Ramirez",
              role: "Macro Strategist"
            },
            {
              quote: "Transformed my timing on major index moves completely. Remarkable methodology.",
              name: "Connor Price",
              role: "Active FX Trader"
            },
            {
              quote: "Refined my execution and disciplined risk management across macro assets.",
              name: "Holly Webb",
              role: "Capital Allocator"
            },
            {
              quote: "The level of market insight and order flow precision is second to none.",
              name: "Dominic Cross",
              role: "Equity Trader"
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
            },
            {
              title: "How can Chucky Trades help me become a better trader?",
              description: "Through a structured, institutional-style framework focused on market structure, strict risk management, and disciplined execution without emotion."
            },
            {
              title: "What exactly am I getting when I work with you?",
              description: "Direct access to our proprietary methodology, execution frameworks, and structured guidance built around discipline. Reach out via the inquiry form for the exact breakdown of what is included."
            },
            {
              title: "Why should I choose you over other trading educators?",
              description: "We replace guesswork and hype with precise strategy, institutional market structure, and relentless adherence to discipline."
            },
            {
              title: "Do I need any previous trading experience?",
              description: "No matter your starting point, our approach builds from core execution and risk fundamentals up. Inquire directly to confirm the right starting path for your experience level."
            },
            {
              title: "Can you help me if I'm consistently losing money?",
              description: "We help identify execution gaps, tighten risk control, and build repeatable rules—though no trading approach eliminates market risk or guarantees profits."
            },
            {
              title: "How much does it cost to work with you?",
              description: "Pricing and access details are shared directly once we confirm fit. Use the inquiry form below to request current rates."
            },
            {
              title: "What results can I realistically expect?",
              description: "Trading carries inherent risk and results vary by individual discipline and execution. Our focus is building a structured, repeatable process rather than promising specific returns."
            },
            {
              title: "How quickly can I start seeing improvements?",
              description: "Progress depends on your starting experience, screen time, and consistency applying the rules. Better risk control and process discipline start from day one."
            },
            {
              title: "Will I receive personal support if I get stuck?",
              description: "Submit an inquiry to confirm the current level of direct guidance and support available when you join."
            },
            {
              title: "Do you offer one-on-one consultations?",
              description: "Use the direct inquiry form or call to check current availability for one-on-one sessions and verify fit."
            },
            {
              title: "How much time will I need to dedicate each day?",
              description: "Commitment varies with the sessions and markets you trade. Inquire directly and we will help outline a realistic routine around your schedule."
            },
            {
              title: "Will I learn how to trade independently?",
              description: "Yes—the goal is independent market reading, structured planning, and disciplined self-execution rather than relying on alerts alone."
            },
            {
              title: "Do you provide real-time market analysis?",
              description: "Ask through the direct inquiry form for details on current live coverage and session briefings included with your access."
            },
            {
              title: "What happens after I purchase a membership?",
              description: "Submit an inquiry to receive the current onboarding steps and access timeline before enrolling."
            },
            {
              title: "Can I cancel if the service isn't right for me?",
              description: "Cancellation and membership terms are provided before you enroll. Reach out directly through the inquiry form to review the current policy."
            },
            {
              title: "How do I know your strategies actually work?",
              description: "Our approach emphasizes transparent market structure, strict risk management, and repeatable execution rules. Past outcomes never guarantee future results—inquire directly to learn more about the methodology."
            },
            {
              title: "Do you work with traders who have full-time jobs?",
              description: "Many traders balance the markets with full-time careers. Reach out with your availability so we can confirm whether your schedule aligns with our approach."
            },
            {
              title: "Can you help me develop a trading plan?",
              description: "Yes—defining clear setups, risk limits, and execution rules is central to building a disciplined trading plan."
            },
            {
              title: "Do you teach risk management and discipline?",
              description: "Absolutely. Risk management and absolute discipline sit at the core of the KAIROS methodology."
            },
            {
              title: "How do I get started?",
              description: "Use the direct inquiry form below to share your trading inquiry and verify fit with CHUCKY TRADES."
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
