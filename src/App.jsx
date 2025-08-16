import Hero from "./components/Hero";
import About from "./section/About";
import Navbar from "./section/Navbar";
import Services from "./section/Services";
import WhyChooseUs from "./section/WhyChooseUs";
import "swiper/css"

function App() {
  return (
    <>
    <Navbar />
    <Hero />
    <About />
    <WhyChooseUs />
    <Services />
    </>
  );
}

export default App;
