import SvgSprite from "@/components/home/SvgSprite";
import Header from "@/components/home/Header";
import MobileDrawer from "@/components/home/MobileDrawer";
import Intro from "@/components/home/Intro";
import Proof from "@/components/home/Proof";
import Products from "@/components/home/Products";
import Copilot from "@/components/home/Copilot";
import Agentic from "@/components/home/Agentic";
import CrmFeatures from "@/components/home/CrmFeatures";
import Mesh from "@/components/home/Mesh";
import Hrms from "@/components/home/Hrms";
import Connected from "@/components/home/Connected";
import Closer from "@/components/home/Closer";
import Footer from "@/components/home/Footer";
import HomeEffects from "@/components/home/HomeEffects";

export default function Home() {
  return (
    <>
      <SvgSprite />
      <Header />
      <MobileDrawer />
      <main>
        <Intro />
        <Proof />
        <Products />
        <Copilot />
        <Agentic />
        <CrmFeatures />
        <Mesh />
        <Hrms />
        <Connected />
        <Closer />
      </main>
      <Footer />
      <HomeEffects />
    </>
  );
}
