import Navbar from "@/components/Navbar";
import Carousel from "@/components/Carousel";
import FeaturedProducts from "@/components/FeaturedProducts";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Carousel />
      <FeaturedProducts />
    </div>
  );
}
