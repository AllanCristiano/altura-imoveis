import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Properties from "@/components/Properties";
import Lifestyle from "@/components/Lifestyle";
import Stats from "@/components/Stats";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Manifesto />
      <Properties />
      <Lifestyle />
      <Stats />
      <Testimonial />
      <Contact />
      <Footer />
    </main>
  );
}
