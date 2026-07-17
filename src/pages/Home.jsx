import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import PartnerLogos from "../components/PartnerLogos/PartnerLogos";
import PopularCars from "../components/PopularCars/PopularCars";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../components/Testimonials/Testimonials";
import Reviews from "../components/Reviews/Reviews";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <PartnerLogos />
      <PopularCars />
      <WhyChooseUs />
      <Testimonials />
      <Reviews />
      <Footer />
    </>
  );
}

export default Home;