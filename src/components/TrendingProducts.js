import React, { useEffect, useState } from "react";
import "../App.css";

export default function TrendingProducts() {
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    fetch(
      "https://myvillage.dev.birthplace.in/api/shops/trending/products/rtk-gold-shop"
    )
      .then((res) => res.json())
      .then((data) => {
        setTrending(data?.data || []);
      })
      .catch((err) => console.log("Trending Fetch Error:", err));
  }, []);

  return (
    <div className="trending-wrapper">
      <h2 className="section-title">TRENDING PRODUCTS</h2>

      <div className="trending-grid">
        {trending.map((item) => (
          <div key={item.id} className="trending-card">
            <img
              src={item?.product_image}
              alt={item?.product_name}
              className="trending-img"
            />

            <h3 className="trending-name">{item?.product_name}</h3>

            <p className="trending-price">₹{item?.product_price}</p>

            <button className="trending-btn">View More</button>
          </div>
        ))}
      </div>
    </div>
  );
}
