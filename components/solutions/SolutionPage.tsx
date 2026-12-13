import SolutionExperience from "./SolutionExperience";
import HeroDashboard from "./business-systems/HeroDashboard";
import SalesFlowViz from "./SalesFlowViz";
import HeroBlueprint from "./custom-solutions/HeroBlueprint";
import WorkflowMorphViz from "./custom-solutions/WorkflowMorphViz";
import HeroDevices from "./digital-experiences/HeroDevices";
import DeviceFlowViz from "./digital-experiences/DeviceFlowViz";
import HeroPos from "./pos-equipment/HeroPos";
import TransactionViz from "./pos-equipment/TransactionViz";
import HeroMigration from "./implementation/HeroMigration";
import ReadinessViz from "./implementation/ReadinessViz";
import HeroFunnel from "./growth/HeroFunnel";
import FunnelViz from "./growth/FunnelViz";
import GenericHero from "./generic/GenericHero";
import GenericFlowViz from "./generic/GenericFlowViz";
import type { SolutionData } from "@/lib/content/types";

/* The original six keep their hand-made visuals; added solutions get
   visuals generated from their own content. */
const customVisuals: Record<string, { hero: React.ReactNode; viz: React.ReactNode }> = {
  "business-systems": { hero: <HeroDashboard />, viz: <SalesFlowViz /> },
  "custom-solutions": { hero: <HeroBlueprint />, viz: <WorkflowMorphViz /> },
  "digital-experiences": { hero: <HeroDevices />, viz: <DeviceFlowViz /> },
  "pos-equipment": { hero: <HeroPos />, viz: <TransactionViz /> },
  implementation: { hero: <HeroMigration />, viz: <ReadinessViz /> },
  growth: { hero: <HeroFunnel />, viz: <FunnelViz /> },
};

export default function SolutionPage({ slug, solution }: { slug: string; solution: SolutionData }) {
  const visuals = customVisuals[slug] ?? {
    hero: <GenericHero solution={solution} />,
    viz: <GenericFlowViz solution={solution} />,
  };
  return <SolutionExperience solution={solution} heroVisual={visuals.hero} viz={visuals.viz} />;
}
