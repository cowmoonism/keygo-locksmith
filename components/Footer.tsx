import Link from "next/link";
import { business } from "@/content/business";
import { publishedCities } from "@/content/cities";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <section className="footer-section" aria-labelledby="footer-business">
            <h2 id="footer-business">{business.name}</h2>
            <p>Professional mobile locksmith service for vehicles, homes, and businesses.</p>
            <p>{business.publicLocationLabel}</p>
            <p>Locksmith license: {business.license}</p>
          </section>
          <nav className="footer-section" aria-labelledby="footer-services">
            <h2 id="footer-services">Services</h2>
            <ul>
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.shortTitle}</Link>
                </li>
              ))}
              <li>
                <Link href="/services">All services</Link>
              </li>
            </ul>
          </nav>
          <nav className="footer-section" aria-labelledby="footer-areas">
            <h2 id="footer-areas">Service areas</h2>
            <ul>
              {publishedCities.map((city) => (
                <li key={city.slug}>
                  <Link href={`/service-areas/${city.slug}`}>{city.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas">Full coverage list</Link>
              </li>
            </ul>
          </nav>
          <section className="footer-section" aria-labelledby="footer-contact">
            <h2 id="footer-contact">Contact</h2>
            <ul>
              <li>
                <a href={business.phone.href}>{business.phone.display}</a>
              </li>
              <li>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li>{business.hours.display}</li>
              <li>
                <Link href="/privacy-policy">Privacy policy</Link>
              </li>
              <li>
                <Link href="/terms-of-use">Terms of use</Link>
              </li>
            </ul>
          </section>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {business.name}. Mobile service only; no public storefront is represented on
            this website.
          </p>
        </div>
      </div>
    </footer>
  );
}
