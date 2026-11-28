import { Nav } from "@/components/public/nav";
import { Hero } from "@/components/public/hero";
import { About } from "@/components/public/about";
import { Services } from "@/components/public/services";
import { Why } from "@/components/public/why";
import { Transformations } from "@/components/public/transformations";
import { Stylists } from "@/components/public/stylists";
import { Visit } from "@/components/public/visit";
import { Reviews } from "@/components/public/reviews";
import { Lookbook } from "@/components/public/lookbook";
import { Faq } from "@/components/public/faq";
import { Booking } from "@/components/public/booking";
import { Footer } from "@/components/public/footer";

// Public homepage — one scrolling page, sections in board order
// PUB-02 Hero → PUB-12 Booking + Footer.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Why />
        <Transformations />
        <Stylists />
        <Visit />
        <Reviews />
        <Lookbook />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
