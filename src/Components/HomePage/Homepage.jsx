import React, { useState } from "react";

import NavBar from "../NavBar/NavBar";
import HeroSection from "../HeroSection/HeroSection";
import Categories, { CATEGORIES } from "../Categories/Categories";
import { DealsStrip, ProductGrid } from "../Productsection/Productsection";
import Testimonials from "../Testimonials/Testimonials";
import Newsletter from "../Newsletter/Newsletter";
import Footer from "../Footer/Footer";

const REAL_CATS = CATEGORIES.map((c) => c.key);

function HomePage() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <Categories active={activeCategory} onSelect={setActiveCategory} />

        {activeCategory === "all" ? (
          <>
            <DealsStrip />
            {REAL_CATS.map((cat) => (
              <ProductGrid key={cat} category={cat} />
            ))}
          </>
        ) : (
          <>
            <ProductGrid category={activeCategory} />
          </>
        )}

        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;