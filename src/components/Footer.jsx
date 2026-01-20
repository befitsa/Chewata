import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Top Section - Brand & Social */}
        <div className="footer-top">
          <div className="footer-brand">
            <h1 className="footer-logo">Chewata</h1>
            <p className="footer-tagline">
              Your one-stop hub for entertainment news, live events, and ticket purchasing.
            </p>
          </div>
          
          <div className="social-icons">
            <span className="social-icon"><i class="uil uil-instagram-alt"></i></span>
            <span className="social-icon"><i class="uil uil-message"></i></span>
            <span className="social-icon"><i class="uil uil-twitter"></i></span>
            <span className="social-icon"><i class="uil uil-facebook-f"></i></span>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Middle Section - Links Side by Side */}
        <div className="footer-middle">
          
          {/* Quick Links - Left */}
          <div className="footer-column">
            <h3 className="column-title">Quick Links</h3>
            <div className="column-links">
              <span className="footer-link">Events</span>
              <span className="footer-link">News</span>
              <span className="footer-link">Artists</span>
              <span className="footer-link">Venues</span>
            </div>
          </div>

          {/* Categories - Middle */}
          <div className="footer-column">
            <h3 className="column-title">Categories</h3>
            <div className="column-links">
              <span className="footer-link">Concerts</span>
              <span className="footer-link">Festivals</span>
              <span className="footer-link">Shows</span>
              <span className="footer-link">Cultural Events</span>
            </div>
          </div>

          {/* Support - Right */}
          <div className="footer-column">
            <h3 className="column-title">Support</h3>
            <div className="column-links">
              <span className="footer-link">Help Center</span>
              <span className="footer-link">Contact Us</span>
              <span className="footer-link">Privacy Policy</span>
              <span className="footer-link">Terms of Service</span>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Section - Copyright */}
        <div className="footer-bottom">
          <p className="copyright">
            © 2026 Chewata Platform. All rights reserved.
          </p>
          <p className="made-with">
            Made with TASH for entertainment
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;