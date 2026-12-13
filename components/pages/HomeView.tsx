import Header from "@/components/SiteHeader";
import HeroSection from "@/components/sections/HeroSection";
import BaronWorldSection from "@/components/sections/BaronWorldSection";
import ManageSection from "@/components/sections/ManageSection";
import BuildSection from "@/components/sections/BuildSection";
import ConnectSection from "@/components/sections/ConnectSection";
import EquipSection from "@/components/sections/EquipSection";
import OperateSection from "@/components/sections/OperateSection";
import GrowSection from "@/components/sections/GrowSection";
import WorldsConvergeSection from "@/components/sections/WorldsConvergeSection";
import HowWeWorkSection from "@/components/sections/HowWeWorkSection";
import WhyAlBaronSection from "@/components/sections/WhyAlBaronSection";
import VisionSection from "@/components/sections/VisionSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/Footer";
import { getContact, getHome, getSolutionList } from "@/lib/content";

/* The whole homepage; rendered by "/" and by the on-page editor. */
export default function HomeView() {
  const home = getHome();
  const contact = getContact();

  return (
    <>
      <Header />
      <main>
        <HeroSection content={home.hero} />
        <BaronWorldSection content={home.solutions} solutions={getSolutionList()} />
        <ManageSection content={home.manage} />
        <BuildSection content={home.build} />
        <ConnectSection content={home.connect} />
        <EquipSection content={home.equip} />
        <OperateSection content={home.operate} />
        <GrowSection content={home.grow} />
        <WorldsConvergeSection content={home.converge} />
        <HowWeWorkSection content={home.howWeWork} />
        <WhyAlBaronSection content={home.why} />
        <VisionSection content={home.vision} />
        <CTASection content={home.cta} contact={contact} />
      </main>
      <Footer />
    </>
  );
}
