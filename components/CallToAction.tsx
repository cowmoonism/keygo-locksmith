import Link from "next/link";
import { business } from "@/content/business";
import { Icon } from "./Icon";

export function CallToAction({
  title = "Need a locksmith?",
  description = "Call with the service location and a few details. KeyGo will confirm coverage, an estimate, and an arrival window before dispatch.",
}) {
  return (
    <section className="cta-section">
      <div className="container cta-card">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-primary" href={business.phone.href}>
            <Icon name="phone" className="icon-sm" />
            {business.phone.display}
          </a>
          <Link className="btn btn-light" href="/contact">
            Request service
          </Link>
        </div>
      </div>
    </section>
  );
}
