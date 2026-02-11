import Data from "../../data/Data";
import ProductCard from "../../components/products/ProductCard";
import { useState } from "react";
import "../../styles/products.css";

const Products = () => {

  const [category, setCategory] = useState("All Products");

  const filteredProducts =
    category === "All Products" ? Data : Data.filter((p) => p.category === category);

  return (

    <div className="products-page">

      <h2>Explore Our Collection</h2>

      <select onChange={(e) => setCategory(e.target.value)}>

        <option>All Products</option>
        <option>T-Shirt</option>
        <option>Pants</option>
        <option>Smartwatch</option>
        <option>Shoes</option>

      </select>

      <div className="products-grid">

        {filteredProducts.map((item) => (

          <ProductCard key={item.id} product={item} />
        ))}

      </div>

    </div>
    
  );
  
};

export default Products;


