import Header from "@/components/Header";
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

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BaronWorldSection />
        <ManageSection />
        <BuildSection />
        <ConnectSection />
        <EquipSection />
        <OperateSection />
        <GrowSection />
        <WorldsConvergeSection />
        <HowWeWorkSection />
        <WhyAlBaronSection />
        <VisionSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
