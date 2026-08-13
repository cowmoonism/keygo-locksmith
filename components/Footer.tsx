import Link from "next/link";
import { business } from "@/content/business";
import { primaryNavigation } from "@/content/navigation";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <section className="footer-section" aria-labelledby="footer-business">
            <h3 id="footer-business">{business.name}</h3>
            <p>Professional mobile locksmith service</p>
            <p className="footer-address">{business.publicLocationLabel}</p>
            <p>Locksmith License #: {business.license}</p>
          </section>
          <nav className="footer-section" aria-labelledby="footer-quick-links">
            <h4 id="footer-quick-links">Quick Links</h4>
            <ul>
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <section className="footer-section" aria-labelledby="footer-contact">
            <h4 id="footer-contact">Contact</h4>
            <ul>
              <li>
                <a href={business.phone.href}>{business.phone.display}</a>
              </li>
              <li>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
            </ul>
          </section>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {business.name}.
          </p>
          <p>
            <Link href="/privacy-policy">Privacy Policy</Link> | <Link href="/terms-of-use">Terms of Use</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
