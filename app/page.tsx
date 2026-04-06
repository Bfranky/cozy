import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experiences from "@/components/Experiences";
import Lounge from "@/components/Lounge";
import Restaurant from "@/components/Restaurant";
import Rooms from "@/components/Rooms";
import Events from "@/components/Events";
import SpecialOffers from "@/components/SpecialOffers";
import Gallery from "@/components/Gallery";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import MobileStickyBar from "@/components/MobileStickyBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experiences />
        <Lounge />
        <Restaurant />
        <Rooms />
        <Events />
        <SpecialOffers />
        <Gallery />
        <WhyUs />
        <FAQ />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
      <MobileStickyBar />
    </>
  );
}
