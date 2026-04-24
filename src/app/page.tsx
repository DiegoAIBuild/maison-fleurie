import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Creations } from "@/components/Creations";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Creations />
      <Testimonials />
      <Contact />
    </>
  );
}
