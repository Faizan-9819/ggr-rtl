"use client";

import {
  AnimationStyleProvider,
  ANIMATION_STYLE_DEFAULT,
  type AnimationStyle,
} from "../features/FeatureReveal";
import ElecHero from "./ElecHero";
import ElecIntro from "./ElecIntro";
import ElecOffer from "./ElecOffer";
import ElecWorkflow from "./ElecWorkflow";
import ElecLocal from "./ElecLocal";
import ElecPricing from "./ElecPricing";
import ElecDesigns from "./ElecDesigns";
import ElecLaunch from "./ElecLaunch";
import ElecCall from "./ElecCall";
import ElecFaq from "./ElecFaq";
import ElecGuide from "./ElecGuide";
import ElecClose from "./ElecClose";

export default function ElectricianClient({
  animationStyle = ANIMATION_STYLE_DEFAULT,
}: {
  animationStyle?: AnimationStyle;
}) {
  return (
    <AnimationStyleProvider value={animationStyle}>
      <main
        id="main"
        // pt-22 clears the fixed Navbar (top-3 + h-[64px] + 12px), the same
        // offset HomeShell gives every other page, so at scroll 0 the bar sits
        // above the hero instead of over it.
        className="relative flex min-h-screen flex-col bg-white pt-22"
      >
        <ElecHero />
        <ElecIntro />
        <ElecOffer />
        <ElecWorkflow />
        <ElecLocal />
        <ElecPricing />
        <ElecDesigns />
        <ElecLaunch />
        <ElecCall />
        <ElecFaq />
        <ElecGuide />
        <ElecClose />
      </main>
    </AnimationStyleProvider>
  );
}
