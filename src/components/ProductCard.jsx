
function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
        />

        {product.onSale && (
          <span className="sale-badge">
            SALE
          </span>
        )}

        {!product.inStock && (
          <span className="stock-badge">
            OUT OF STOCK
          </span>
        )}

      </div>

      <div className="product-info">

        <h3>{product.name}</h3>

        <p className="price">
          {product.price} MAD
        </p>

        <p className={product.inStock ? "available" : "unavailable"}>
          {product.inStock
            ? "In stock"
            : "Currently unavailable"}
        </p>

      </div>

    </div>
  );
}

export default ProductCard;
