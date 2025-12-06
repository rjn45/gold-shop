import React, { useEffect, useState } from "react";
import "../App.css";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(
      "https://myvillage.dev.birthplace.in/api/shops/shops_categories/shop/rtk-gold-shop"
    )
      .then((res) => res.json())
      .then((data) => {
        setCategories(data?.data || []);
      })
      .catch((err) => console.log("Category Fetch Error:", err));
  }, []);

  return (
    <div className="categories-wrapper">
      <h2 className="section-title">CATEGORIES</h2>

      <div className="category-grid">
        {categories.map((item) => (
          <div key={item.id} className="category-card">
            <img
              src={item?.image}
              alt={item?.name}
              className="category-img"
            />

            <h3 className="category-name">{item?.name}</h3>

            <button className="category-btn">View More</button>
          </div>
        ))}
      </div>
    </div>
  );
}
