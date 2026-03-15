import React from 'react'
import "./Footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-title">Shop-It</span>
          <p>Your trusted store for everyday essentials.</p>
        </div>
        <div className="footer-links">
          <span>Quick Links</span>
          <a href="/">Home</a>
          <a href="/Shop">Shop</a>
          <a href="/Cart">Cart</a>
          <a href="/Contact">Contact</a>
        </div>
        <div className="footer-info">
          <span>Support</span>
          <p>Email: support@shop-it.com</p>
          <p>Phone: +91 90000 00000</p>
          <p>Hours: 9:00 AM – 9:00 PM</p>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Shop-It. All rights reserved.</div>
    </footer>
  )
}

export default Footer
