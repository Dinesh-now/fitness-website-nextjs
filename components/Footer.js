export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>FITBEGIN</h2>
          <p>
            Build your strength, improve your health
            and achieve your fitness goals with us.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#facilities">Facilities</a>
          <a href="#services">Services</a>
          <a href="#trainers">Trainers</a>
          <a href="#blog">Blog</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@fitbegin.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Chennai, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 FITBEGIN. All Rights Reserved.</p>
      </div>
    </footer>
  );
}