import { useEffect, useState } from "react";

function ProductGrid() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/products");
        const data = await response.json();

        console.log("Products:", data);
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="products">
      {products.length > 0 ? (
        products.map((product) => (
          <div className="card" key={product._id}>
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: "200px",
                height: "200px",
                objectFit: "contain",
              }}
            />

            <h3>{product.title}</h3>

            <p>₹{product.price}</p>
          </div>
        ))
      ) : (
        <h2>Loading Products...</h2>
      )}
    </section>
  );
}

export default ProductGrid;