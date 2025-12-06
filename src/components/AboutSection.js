import React from "react";
import "../App.css";

export default function AboutSection({ about }) {
  return (
    <div className="about-wrapper">
      <h2 className="section-title">ABOUT</h2>

      <div className="about-card">
        <p>{about}</p>
      </div>
    </div>
  );
}
