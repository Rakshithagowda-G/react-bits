import FadeContent from '../../../content/Animations/FadeContent/FadeContent';
import './Footer.css';

const Footer = () => {
  return (
    <FadeContent blur duration={600}>
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-logo-container">

              <span className="footer-logo-text">skyneski</span>
            </div>
            <p className="footer-description">
              Building digital experiences with passion and precision
            </p>
            <p className="footer-copyright">© {new Date().getFullYear()} skyneski</p>
          </div>

          <div className="footer-links">
            <a href="#home" className="footer-link">
              Home
            </a>
            <a href="#about" className="footer-link">
              About
            </a>
            <a href="#services" className="footer-link">
              Services
            </a>
            <a href="#contact" className="footer-link">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </FadeContent>
  );
};

export default Footer;
