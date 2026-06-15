import About from "@/components/About";
import Advantages from "@/components/Advantages";
import Apartments from "@/components/Apartments";
import Architecture from "@/components/Architecture";
import Calculator from "@/components/Calculator";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Infrastructure from "@/components/Infrastructure";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Advantages />
        <Apartments />
        <Architecture />
        <Gallery />
        <Infrastructure />
        <Calculator />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
