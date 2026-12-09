import type { Metadata } from "next";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export const metadata: Metadata = {
  title: "ShipYard | Discover Your Next Favorite",
  description:
    "Explore sneakers, audio devices, wearables, and gadgets at ShipYard.",
};

export default function Home() {
  return (
    <main className="home-container">
      <section className="hero">
        <p className="hero-label">WELCOME TO SHIPYARD</p>
        <h1>Find your next favorite.</h1>
        <p>
          Discover carefully selected sneakers, audio devices,
          wearables, and everyday gadgets.
        </p>
      </section>

      <section className="products-section">
        <div className="section-heading">
          <h2>Explore Products</h2>
          <p>{products.length} products available</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}