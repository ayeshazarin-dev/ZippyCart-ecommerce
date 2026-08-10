import React, { useState } from "react";

import NavBar from "../NavBar/NavBar";
import HeroSection from "../HeroSection/HeroSection";
import Categories, { CATEGORIES } from "../Categories/Categories";
import { DealsStrip, ProductGrid } from "../Productsection/Productsection";
import Testimonials from "../Testimonials/Testimonials";
import Newsletter from "../Newsletter/Newsletter";
import Footer from "../Footer/Footer";

/* Category keys for the overview mode */
const REAL_CATS = CATEGORIES.map((c) => c.key);

function HomePage() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <>
      <NavBar />
      <main>
        {/* Main Hero Banner with Forest Green Curved Card */}
        <HeroSection />

        {/* Shop By Category Section with Carousel */}
        <Categories active={activeCategory} onSelect={setActiveCategory} />

        {activeCategory === "all" ? (
          /* ─── "All" view: Deals strip + Category product grids ─── */
          <>
            <DealsStrip />
            {REAL_CATS.map((cat) => (
              <ProductGrid key={cat} category={cat} />
            ))}
          </>
        ) : (
          /* ─── Filtered single-category view ─── */
          <>
            <ProductGrid category={activeCategory} />
          </>
        )}

        {/* <Testimonials /> */}
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;