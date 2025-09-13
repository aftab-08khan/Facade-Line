import AluminumPaints from "@/component/aluminumPaints/AluminumPaints";
import Hero from "@/component/hero/Hero";
import Carousel from "@/component/carousel/Carousel";
import Vision from "@/component/vision/Vision";
import Footer from "@/component/footer/Footer";
import About from "@/component/about/About";
import Product from "@/pages/products";
const index = () => {
  return (
    <div>
      <Hero />
      {/* <AluminumPaints /> */}

      <Carousel />
      <About />
      {/* <Product /> */}
      <Vision />
      <Footer />
    </div>
  );
};

export default index;
