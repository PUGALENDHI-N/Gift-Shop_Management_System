import React from "react";
import "../css/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Gift Shop</h3>
        <p>Delivering happiness one gift at a time 🎁</p>
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/">Login/Register</a>
          <a href="/">Order</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Gift Shop. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
