import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copy">© {new Date().getFullYear()} Albatross AI. All rights reserved.</p>
      <p className="footer__sub">MovieFlex — Powered by TMDB</p>
    </footer>
  );
}

export default Footer;
