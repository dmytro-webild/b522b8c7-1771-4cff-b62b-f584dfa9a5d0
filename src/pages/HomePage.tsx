import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";
import VantaHero from "@/components/sections/vanta/VantaHero";
import VantaProblem from "@/components/sections/vanta/VantaProblem";
import VantaSolution from "@/components/sections/vanta/VantaSolution";
import VantaHowItWorks from "@/components/sections/vanta/VantaHowItWorks";
import VantaFeatures from "@/components/sections/vanta/VantaFeatures";
import VantaInteractiveDemo from "@/components/sections/vanta/VantaInteractiveDemo";
import VantaFinalCta from "@/components/sections/vanta/VantaFinalCta";

export default function HomePage() {
  return (
    <>
      <LoaderMonogramDraw label="VANTA AUTOMATION" onComplete={() => {}} />

      <div id="hero" data-section="hero" data-scene>
        <VantaHero introDelay={1.1} />
      </div>

      <div id="problem" data-section="problem">
        <VantaProblem />
      </div>

      <div id="solution" data-section="solution">
        <VantaSolution />
      </div>

      <div id="how-it-works" data-section="how-it-works">
        <VantaHowItWorks />
      </div>

      <div id="features" data-section="features">
        <VantaFeatures />
      </div>

      <div id="demo" data-section="demo">
        <VantaInteractiveDemo />
      </div>

      <div id="book-demo" data-section="book-demo">
        <VantaFinalCta />
      </div>
    </>
  );
}
