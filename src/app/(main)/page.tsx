import { Hero } from "@/components/sections/Hero";
import { NewOpening } from "@/components/sections/NewOpening";
import { About } from "@/components/sections/About";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ClubsPreview } from "@/components/sections/ClubsPreview";
import { PlansPreview } from "@/components/sections/PlansPreview";
import { AppCTA } from "@/components/sections/AppCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <NewOpening />
      <About />
      <HowItWorks />
      <ClubsPreview />
      <PlansPreview />
      <AppCTA />
    </>
  );
}
