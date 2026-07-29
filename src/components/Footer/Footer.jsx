import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h3>Harshitha</h3>

      <p>Thank you for visiting my portfolio.</p>

      <div className="footer-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Harshitha. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;