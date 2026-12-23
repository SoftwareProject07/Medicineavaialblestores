import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/5MinDashboard.css";

const categories = [
  { name: "Medicines", icon: "💊", color: "#eaf3ff" },
  { name: "Personal Care", icon: "🧴", color: "#eafaf3" },
  { name: "Health Conditions", icon: "❤️", color: "#fff0f3" },
  { name: "Vitamins & Supplements", icon: "🧡", color: "#fff7e8" },
  { name: "Diabetes Care", icon: "🩺", color: "#eef2ff" },
  { name: "Healthcare Devices", icon: "🩻", color: "#edf5ff" },
  { name: "Homeopathic Medicine", icon: "🌿", color: "#eff9f0" },
  { name: "Health Guide", icon: "📖", color: "#eaf8ff" },
];

const products = [
  {
    id: 1,
    name: "Paracetamol 500mg Tablet",
    price: 10,
    mrp: 15,
    discount: 33,
    image: "💊",
  },
  {
    id: 2,
    name: "ORS Powder",
    price: 25,
    mrp: 35,
    discount: 29,
    image: "🧃",
  },
  {
    id: 3,
    name: "Crocin 650mg Tablet",
    price: 18,
    mrp: 25,
    discount: 28,
    image: "💊",
  },
  {
    id: 4,
    name: "Healthcare Syrup 100ml",
    price: 65,
    mrp: 90,
    discount: 28,
    image: "🧴",
  },
  {
    id: 5,
    name: "Medicine Capsules",
    price: 45,
    mrp: 70,
    discount: 36,
    image: "💊",
  },
];

const sidebarItems = [
  { name: "Dashboard", icon: "🏠", path: "/dashboards" },
  { name: "5 Min Delivery", icon: "⚡", path: "/5min-dashboard" },
  { name: "Test Reports", icon: "🧪", path: "/test-reports" },
  { name: "Health History", icon: "💓", path: "/health-history" },
  { name: "Monthly Progress", icon: "📈", path: "/monthly-progress" },
  { name: "Prescriptions", icon: "📋", path: "/prescriptions" },
  { name: "History", icon: "🕒", path: "/history" },
  { name: "Help & Support", icon: "🎧", path: "/help-support" },
  { name: "Settings", icon: "⚙️", path: "/settings" },
];

export default function FiveMinDashboard() {
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [orderId, setOrderId] = useState("");

  const handleAddToCart = (product) => {
    setCartCount((previous) => previous + 1);

    // Connect your existing cart API / CartContext here.
    console.log("Added to cart:", product);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);

    navigate(
      `/medicines?category=${encodeURIComponent(category)}`
    );
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (search.trim()) {
      navigate(`/medicines?search=${encodeURIComponent(search)}`);
    }
  };

  const handleTrackOrder = (event) => {
    event.preventDefault();

    if (orderId.trim()) {
      navigate(`/track-order/${encodeURIComponent(orderId)}`);
    }
  };

  return (
    <div className="five-min-dashboard">

      {/* TOP HEADER */}
      <header className="five-min-header">

        <div
          className="five-min-logo"
          onClick={() => navigate("/dashboards")}
        >
          <span className="logo-cross">✚</span>

          <div>
            <h2>AKMedizostore</h2>
            <small>Health for a Better Tomorrow</small>
          </div>
        </div>

        <form className="five-min-search" onSubmit={handleSearch}>
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search for Medicines, Health Products and More..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        <button
          className="header-location"
          onClick={() => navigate("/my-addresses")}
        >
          📍 Patna, Bihar
          <span>⌄</span>
        </button>

        <button
          className="header-account"
          onClick={() => navigate("/customer-profile")}
        >
          👤 My Account
          <span>⌄</span>
        </button>

        <button
          className="header-cart"
          onClick={() => navigate("/my-cart")}
        >
          🛒 Cart
          <span className="cart-count">{cartCount}</span>
        </button>

      </header>

      {/* MAIN LAYOUT */}
      <div className="five-min-layout">

        {/* SIDEBAR */}
        <aside className="five-min-sidebar">

          <div className="sidebar-menu">

            {sidebarItems.map((item) => (
              <button
                key={item.name}
                className={`sidebar-item ${
                  item.name === "5 Min Delivery" ? "active" : ""
                }`}
                onClick={() => navigate(item.path)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}

            <div className="sidebar-divider" />

            <button
              className="sidebar-item lab-panel"
              onClick={() => navigate("/lab-test-panel")}
            >
              <span className="sidebar-icon">🧪</span>
              <span>LAB TEST PANEL</span>
            </button>

            <button
              className="sidebar-item"
              onClick={() => navigate("/master-update")}
            >
              <span className="sidebar-icon">📝</span>
              <span>Master Update</span>
            </button>

            <button
              className="sidebar-item"
              onClick={() => navigate("/medicines")}
            >
              <span className="sidebar-icon">💊</span>
              <span>Medicines</span>
            </button>

            <button
              className="sidebar-item"
              onClick={() => navigate("/my-cart")}
            >
              <span className="sidebar-icon">🛒</span>
              <span>My Cart</span>
            </button>

            <button
              className="sidebar-item"
              onClick={() => navigate("/orders")}
            >
              <span className="sidebar-icon">🚚</span>
              <span>Orders</span>
            </button>

            <button
              className="sidebar-item"
              onClick={() => navigate("/unavailable-medicines")}
            >
              <span className="sidebar-icon">ℹ️</span>
              <span>Unavailable Medicines</span>
            </button>

            <button
              className="sidebar-item"
              onClick={() => navigate("/customer-profile")}
            >
              <span className="sidebar-icon">👤</span>
              <span>Customer Profile</span>
            </button>

          </div>

          <div className="sidebar-user">
            <div className="user-avatar">G</div>

            <div>
              <strong>Gautam Dev</strong>
              <small>Customer Account</small>
            </div>
          </div>

        </aside>

        {/* MAIN CONTENT */}
        <main className="five-min-content">

          {/* BACK BUTTON */}
          <button
            className="back-dashboard"
            onClick={() => navigate("/dashboards")}
          >
            ← Back to Dashboard
          </button>

          {/* PAGE TITLE */}
          <div className="five-min-page-title">
            <div className="title-icon">⚡</div>

            <div>
              <h1>5 Min Delivery</h1>
              <p>Get Medicines in Just 5 Minutes</p>
            </div>
          </div>

          {/* PROMOTIONAL BANNER */}
          <section className="five-min-banner">

            <div className="banner-left">

              <p className="banner-heading">
                Get Medicines in
              </p>

              <div className="banner-time">
                5 Min
              </div>

              <h2>Urgent Medicine Delivery</h2>

              <button
                className="banner-shop-button"
                onClick={() => navigate("/medicines")}
              >
                Shop Now <span>→</span>
              </button>

            </div>

            <div className="banner-delivery-boy">
              🛵
            </div>

            <div className="banner-right">

              <div className="banner-clock">
                ⏱️
              </div>

              <div className="banner-time-label">
                <strong>5 Min</strong>
                <span>Delivery</span>
              </div>

              <div className="banner-benefits">
                <p>🟢 Ultra Fast Delivery</p>
                <p>🟢 Safe & Secure</p>
                <p>🟢 24x7 Support</p>
              </div>

            </div>

          </section>

          {/* CATEGORY SECTION */}
          <section className="five-min-category-section">

            <div className="section-heading">
              <h2>Shop by Category</h2>

              <button
                onClick={() => navigate("/medicines")}
              >
                View All →
              </button>
            </div>

            <div className="five-min-categories">

              {categories.map((category) => (
                <button
                  key={category.name}
                  className={`category-card ${
                    selectedCategory === category.name
                      ? "category-selected"
                      : ""
                  }`}
                  style={{ backgroundColor: category.color }}
                  onClick={() => handleCategoryClick(category.name)}
                >
                  <span className="category-icon">
                    {category.icon}
                  </span>

                  <span className="category-name">
                    {category.name}
                  </span>
                </button>
              ))}

            </div>

          </section>

          {/* PRODUCT SECTION */}
          <section className="five-min-product-section">

            <div className="section-heading">
              <h2>
                <span className="lightning-icon">⚡</span>
                Available for 5-Min Delivery
              </h2>

              <button
                onClick={() => navigate("/medicines")}
              >
                View All Products →
              </button>
            </div>

            <div className="five-min-products">

              {products.map((product) => (
                <div
                  className="five-min-product-card"
                  key={product.id}
                >

                  <div
                    className="product-image"
                    onClick={() =>
                      navigate(`/medicine-details/${product.id}`)
                    }
                  >
                    {product.image}
                  </div>

                  <h3>{product.name}</h3>

                  <div className="product-price-row">

                    <strong className="product-price">
                      ₹{product.price}
                    </strong>

                    <del className="product-mrp">
                      ₹{product.mrp}
                    </del>

                    <span className="product-discount">
                      {product.discount}% OFF
                    </span>

                  </div>

                  <button
                    className="add-cart-button"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>

                </div>
              ))}

            </div>

          </section>

          {/* TRACK ORDER */}
          <section className="five-min-track-section">

            <div className="track-order-card">

              <div>
                <h2>📍 Track Your Order</h2>
                <p>Check your medicine delivery status</p>
              </div>

              <form
                className="track-order-form"
                onSubmit={handleTrackOrder}
              >
                <input
                  type="text"
                  placeholder="Enter Order ID"
                  value={orderId}
                  onChange={(event) =>
                    setOrderId(event.target.value)
                  }
                  required
                />

                <button type="submit">
                  Track
                </button>
              </form>

            </div>

            <div className="five-min-support-card">

              <h2>🎧 Need Help?</h2>

              <p>
                Our support team is here to help you.
              </p>

              <button
                onClick={() => navigate("/help-support")}
              >
                Contact Us
              </button>

            </div>

          </section>

        </main>

      </div>

    </div>
  );
}