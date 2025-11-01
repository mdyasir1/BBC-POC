  import Image from "next/image";
  import FooterNewsNavigation from "./FooterNewsNavigation";

  export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
      <footer className="bbc-footer" role="contentinfo">
        <div className="container text-start">
          
          <div className="bbc-footer-logo">
            <Image src="/bbc-logo.svg" alt="BBC logo" width={90} height={30} />
          </div>

          
          <FooterNewsNavigation />

          <div className="bbc-footer-language border-bottom pb-3 mb-3">
            <div className="dropdown d-inline-block">
              <button
                className="btn btn-light border dropdown-toggle fw-semibold"
                type="button"
                id="languageDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                BBC in other languages
              </button>
              <ul className="dropdown-menu" aria-labelledby="languageDropdown">
                <li><a className="dropdown-item" href="#">Español</a></li>
                <li><a className="dropdown-item" href="#">العربية</a></li>
                <li><a className="dropdown-item" href="#">हिन्दी</a></li>
              </ul>
            </div>
          </div>

          
          <div className="bbc-footer-social mb-3">
            <strong className="me-2">Follow BBC on:</strong>
            <a href="#" className="bbc-social-link"><i className="bi bi-facebook"></i></a>
            <a href="#" className="bbc-social-link"><i className="bi bi-instagram"></i></a>
            <a href="#" className="bbc-social-link"><i className="bi bi-twitter-x"></i></a>
            <a href="#" className="bbc-social-link"><i className="bi bi-tiktok"></i></a>
            <a href="#" className="bbc-social-link"><i className="bi bi-linkedin"></i></a>
            <a href="#" className="bbc-social-link"><i className="bi bi-youtube"></i></a>
          </div>

          
          <ul className="bbc-footer-links nav flex-wrap small mb-3">
            <li className="nav-item"><a href="#" className="nav-link ps-0">Terms of Use</a></li>
            <li className="nav-item"><a href="#" className="nav-link">Privacy Policy</a></li>
            <li className="nav-item"><a href="#" className="nav-link">Cookies</a></li>
            <li className="nav-item"><a href="#" className="nav-link">Accessibility Help</a></li>
            <li className="nav-item"><a href="#" className="nav-link">Contact the BBC</a></li>
            <li className="nav-item"><a href="#" className="nav-link">Advertise with us</a></li>
          </ul>

          
          <p className="bbc-footer-copy text-muted small mb-0">
            Copyright {currentYear} BBC. All rights reserved.  
            The BBC is not responsible for the content of external sites.{" "}
            <a href="#" className="text-dark fw-semibold bbc-footer-link">
              Read about our approach to external linking.
            </a>
          </p>
        </div>
      </footer>
    );
  }
