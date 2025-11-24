import HeroSection from "./components/sections/HeroSection";
import FeatureSection from "./components/sections/FeatureSection";
import NewProductsSection from "./components/sections/ProductNew";
import FlashSaleSection from "./components/sections/ProductSale";
import Categories from "./components/sections/Categories";
export default function Home() {
   return (
      <div className="min-h-screen font-sans">
         <HeroSection />
         <main>
            <Categories />
            <FlashSaleSection />
            <FeatureSection />
            <NewProductsSection />
         </main>
      </div>
   );
}
