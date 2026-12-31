import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Facilities from "@/components/Facilities";
import About from "@/components/About";
import Services from "@/components/Services";
import FitnessClub from "@/components/FitnessClub";
import Trainers from "@/components/Trainers";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Facilities />
      <About/>
      <Services/>
      <FitnessClub/>
      <Trainers/>
      < Testimonials/>
      <Blog/>
      <Footer/>

    </>
  );
}