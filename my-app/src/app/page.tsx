import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection/>
        <ProblemSection/>
        <SolutionSection/>
        <ContactSection/>
      </main>
      <Footer />
    </div>
    
  );
}
