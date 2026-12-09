import {
  ArsenalSection,
  ConnectionSection,
  ExperimentsSection,
  FieldLogSection,
  HeroSection,
  MilestonesSection,
  OriginSection,
  ResumeSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OriginSection />
      <ArsenalSection />
      <ExperimentsSection />
      <FieldLogSection />
      <MilestonesSection />
      <ConnectionSection />
      <ResumeSection />
    </>
  );
}
