import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-brand">
              <div className="brand-icon" style={{ width: 28, height: 28, fontSize: 14, borderRadius: 8 }}>
                <i className="bi bi-file-earmark-pdf-fill" />
              </div>
              PDF<span>usion</span>
            </div>
            <span className="footer-tagline">Merge your PDFs with ease — fast, free, and secure.</span>
          </div>

          <div className="footer-right">
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/merge">Merge</Link>
              <Link to="/about">About</Link>
            </div>
            <span className="footer-copy">&copy; {new Date().getFullYear()} PDFusion. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
