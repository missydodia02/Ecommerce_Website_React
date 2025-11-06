import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/home.css";
import ProductCard from "../components/ProductCard";
import SearchFilter from "../components/SearchFilter";

function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch products
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(ress => {
        setProducts(ress.data);
        setFiltered(ress.data);
      })
      .catch(err => console.log(err));
  }, []);

  // Fetch categories
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products/categories")
      .then(res => setCategories(res.data))
      .catch(err => console.log(err));
  }, []);

  // Search and Filter
  useEffect(() => {
    let data = [...products];
    if (selectedCategory !== "all") {
      data = data.filter(p => p.category === selectedCategory);
    }
    if (search.trim() !== "") {
      data = data.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    }
    setFiltered(data);
  }, [search, selectedCategory, products]);

  return (
    <div className="home">
      <SearchFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        search={search}
        setSearch={setSearch}
      />

      <div className="product-grid">
        {filtered.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default Home;
