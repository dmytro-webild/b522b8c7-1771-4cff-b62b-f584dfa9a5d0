import {
  ObjectionCtaBand,
  ObjectionDataLimits,
  ObjectionHero,
  ObjectionListSection,
} from "@/components/sections/objections/ObjectionHandlingSheet";

export default function ObjectionHandlingPage() {
  return (
    <>
      <div id="objection-hero" data-section="objection-hero">
        <ObjectionHero />
      </div>

      <div id="objections-list" data-section="objections-list">
        <ObjectionListSection />
      </div>

      <div id="data-limits" data-section="data-limits">
        <ObjectionDataLimits />
      </div>

      <div id="objection-cta" data-section="objection-cta">
        <ObjectionCtaBand />
      </div>
    </>
  );
}
