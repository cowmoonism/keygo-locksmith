import Link from "next/link";
import type { Metadata } from "next";
import { business } from "@/content/business";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="status-page">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>That page is not available</h1>
        <p>The link may be old, or the requested local guide may still be an unpublished draft.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/">
            Return home
          </Link>
          <a className="btn btn-outline" href={business.phone.href}>
            Call {business.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
