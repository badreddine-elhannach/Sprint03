
import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductSection() {
  return (
    <section className="product-section">

      <div className="section-header">
        <h1>Featured Products</h1>
        <p>Everyday tech and accessories for your desk and bag.</p>
      </div>

      {products.length === 0 ? (
        <p className="empty-message">
          No products available.
        </p>
      ) : (

        <div className="products-grid">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      )}

    </section>
  );
}

export default ProductSection;
