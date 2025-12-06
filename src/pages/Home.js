import React from "react";
import HeroSlider from "../components/HeroSlider";
import AboutSection from "../components/AboutSection";
import Categories from "../components/Categories";
import TrendingProducts from "../components/TrendingProducts";

export default function Home() {
  return (
    <div className="home-page">
      <div className="container">
        <HeroSlider />

        <AboutSection 
            about="RTK Gold Shop offers traditional and modern jewellery crafted with precision and passion. Explore premium gold ornaments, customised designs, and more."
        />
        {/* <Categories /> */}

        <TrendingProducts />
        {/* ============================== */}
{/*       PRODUCTS BY CATEGORY     */}
{/* ============================== */}
<section className="category-section">
  <h2 className="section-title">Products by Category</h2>

  <div className="category-grid">
    <div className="category-card">
      <img src="/images/gold_chain.jpg" alt="Gold Chains" />
      <p>Gold Chains</p>
    </div>

    <div className="category-card">
      <img src="/images/bangles.jpg" alt="Bangles" />
      <p>Bangles</p>
    </div>

    <div className="category-card">
      <img src="/images/earrings.jpg" alt="Earrings" />
      <p>Earrings</p>
    </div>

    <div className="category-card">
      <img src="/images/rings.jpg" alt="Rings" />
      <p>Rings</p>
    </div>
  </div>
</section>

{/* ============================== */}
{/*           BLOGS SECTION        */}
{/* ============================== */}
<section className="blogs-section">
  <h2 className="section-title">Latest Blogs</h2>

  <div className="blogs-grid">

    <div className="blog-card">
      <img src="/images/blog_gold_tips.jpg" alt="Gold Buying Tips" />
      <h3>How to Buy Gold Smartly in 2025</h3>
      <p>Learn how purity, pricing, hallmarking, and making charges affect gold jewellery buying…</p>
      <button className="blog-btn">Read More</button>
    </div>

    <div className="blog-card">
      <img src="/images/blog_jewellery_trends.jpg" alt="Trends" />
      <h3>Top Jewellery Trends for Wedding Season</h3>
      <p>Explore the latest bridal gold ornaments dominating this year’s fashion trends…</p>
      <button className="blog-btn">Read More</button>
    </div>

    <div className="blog-card">
      <img src="/images/blog_care.jpg" alt="Gold Care" />
      <h3>How to Take Care of Gold Jewellery</h3>
      <p>Tips to prevent dullness, scratches, and retain shine of your gold ornaments…</p>
      <button className="blog-btn">Read More</button>
    </div>

  </div>
</section>

{/* ============================== */}
{/*         CONTACT SECTION        */}
{/* ============================== */}
<section className="contact-section">
  <h2 className="section-title">Contact Us</h2>

  <div className="contact-wrapper">

    {/* Left Side - Contact Details */}
    <div className="contact-details">
      <h3>RTK Gold Shop</h3>

      <p><strong>📍 Address:</strong> Ramchandi Chhaka, Kendrapara, Odisha</p>
      <p><strong>📞 Phone:</strong> +91 9876543210</p>
      <p><strong>✉️ Email:</strong> rtkjewellery@gmail.com</p>

      <h4>🕒 Opening Hours</h4>
      <p>Mon – Sun: 9:00 AM – 9:00 PM</p>

      <h4>💬 Need help?</h4>
      <p>Feel free to message us anytime for gold price updates or design enquiries.</p>
    </div>

    {/* Right Side - Contact Form */}
    <form className="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <input type="text" placeholder="Your Phone" required />
      <textarea placeholder="Your Message" rows="4" required></textarea>

      <button type="submit" className="contact-btn">Send Message</button>
    </form>
  </div>
</section>

      {/* ============================== */}
{/*           FOOTER               */}
{/* ============================== */}
<footer className="footer">
  <div className="footer-container">

    {/* Column 1 */}
    <div className="footer-col">
      <h3>RTK Gold Shop</h3>
      <p>Your trusted jewellery store for premium gold ornaments, handcrafted designs & hallmark quality.</p>
    </div>

    {/* Column 2 */}
    <div className="footer-col">
      <h4>Quick Links</h4>
      <ul>
        <li>Home</li>
        <li>Trending</li>
        <li>Categories</li>
        <li>Blogs</li>
        <li>Contact</li>
      </ul>
    </div>

    {/* Column 3 */}
    <div className="footer-col">
      <h4>Contact Info</h4>
      <p>📍 Ramchandi Chhaka, Kendrapara, Odisha</p>
      <p>📞 +91 9876543210</p>
      <p>✉️ rtkjewellery@gmail.com</p>
    </div>

    {/* Column 4 */}
    <div className="footer-col">
      <h4>Follow Us</h4>
      <div className="social-links">
        <span>📘</span>
        <span>📸</span>
        <span>🎥</span>
        <span>💬</span>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    © {new Date().getFullYear()} RTK Gold Shop. All Rights Reserved.
  </div>
</footer>
 



      </div>
    </div>
  ); 
}
