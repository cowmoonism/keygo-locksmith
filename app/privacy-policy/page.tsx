import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { business } from "@/content/business";
import { createPageMetadata } from "@/lib/seo";

const description =
  "How KeyGo Locksmith Service collects, uses, protects, and shares information submitted through this website.";
export const metadata: Metadata = createPageMetadata({ title: "Privacy Policy", description, path: "/privacy-policy" });

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" description={description} path="/privacy-policy" lastUpdated="August 12, 2026">
      <p>
        This policy explains website data practices for {business.legalName}, operating as {business.name}. It does not
        replace the privacy terms of services you choose to open, such as WhatsApp.
      </p>
      <h2>1. Information you provide</h2>
      <p>
        The service-request form asks for service type, name, phone number, and an optional description. Please do not
        send payment-card details, passwords, identity-document images, or other unnecessary sensitive information
        through the message field. The request may also include the current page path, sanitized campaign parameters,
        and the referring site hostname so KeyGo can understand which service page led to the request. It does not
        include the referring page query string.
      </p>
      <h2>2. Security and abuse-prevention data</h2>
      <p>
        The application may use request metadata such as IP address, origin, time, and request size to validate requests
        and limit abuse. The application hashes the rate-limit identity before writing its counter and does not
        intentionally write form contents or raw IP addresses to application logs.
      </p>
      <h2>3. How information is used</h2>
      <ul>
        <li>Respond to a service request and confirm coverage, scope, an estimate, and an arrival window.</li>
        <li>Perform ownership or property-authorization checks before restricted locksmith work.</li>
        <li>Provide invoices, receipts, warranty support, and business records when applicable.</li>
        <li>Protect the website and lead endpoint from spam, fraud, and misuse.</li>
      </ul>
      <h2>4. Service providers</h2>
      <p>
        The website is designed to run on Cloudflare Workers. Lead details are sent server-to-server only to the
        delivery provider configured by KeyGo, such as an approved Google Form or private webhook. After confirmed
        delivery, an owner-approved private operations notification provider may receive the same operationally useful
        lead fields. The public browser is not given provider credentials. Those providers process information under
        their own terms.
      </p>
      <h2>5. Cookies, storage, and analytics</h2>
      <p>
        The current site does not require advertising cookies and does not store contact-form values in localStorage.
        Analytics are disabled unless an owner-approved, consent-aware configuration is added and documented.
      </p>
      <h2>6. Retention</h2>
      <p>
        KeyGo keeps service and warranty records only as long as reasonably needed for the request, warranty,
        accounting, dispute, or legal obligations. Cloudflare, the delivery provider, telecommunications providers, and
        email systems may keep separate operational records under their own policies.
      </p>
      <h2>7. Sharing</h2>
      <p>
        KeyGo does not sell personal information. Information may be shared with technicians and service providers that
        need it to fulfill the request, or when required for safety, fraud prevention, legal compliance, or a valid
        legal process.
      </p>
      <h2>8. Security</h2>
      <p>
        The application uses server-side validation, origin checks, request-size limits, bot controls, rate limiting,
        HTTPS hosting, and restrictive response headers. No internet system can guarantee absolute security.
      </p>
      <h2>9. Your choices</h2>
      <p>
        You can call instead of using the web form. You may ask KeyGo to review, correct, or delete information, subject
        to records that must be retained for legal, accounting, warranty, fraud-prevention, or dispute purposes.
      </p>
      <h2>10. Children</h2>
      <p>
        The website and locksmith services are not directed to children under 13. Do not submit a child’s personal
        information through the form.
      </p>
      <h2>11. Changes</h2>
      <p>
        Material changes will be posted here with a revised update date. Continued use after a change is subject to the
        updated policy.
      </p>
      <h2>12. Contact</h2>
      <p>
        Questions can be sent to <a href={`mailto:${business.email}`}>{business.email}</a> or raised by calling{" "}
        <a href={business.phone.href}>{business.phone.display}</a>.
      </p>
    </LegalPage>
  );
}
