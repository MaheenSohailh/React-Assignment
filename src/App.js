import './App.css';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Page3 from "./components/Page3";
import Page4 from "./components/Page4";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Page3 />
      <Page4 />
      <Features />
      <Gallery />
       <Pricing />
       <FAQ />
       <Contact />
       <Footer />
       <ScrollToTop />
    </>
  );
}

export default App;
