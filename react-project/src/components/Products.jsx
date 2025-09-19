import React from "react";

const products = [
  { id: 1, name: "Nike", img: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png" },
  { id: 2, name: "Puma", img: "https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png" },
  { id: 3, name: "Adidas", img: "https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png" },
  { id: 4, name: "Reebok", img: "https://cdn.freebiesupply.com/images/large/2x/reebok-logo-black-and-white.png"},
  { id: 5, name: "Under Armour", img: "https://www.sportico.com/wp-content/uploads/2025/02/GettyImages-2178745382-e1738851234960.jpg?w=1280&h=721&crop=1&resize=681%2C383" },
];

function Products() {
  return (
    <section className="products">
      <h2>Our Brands</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
