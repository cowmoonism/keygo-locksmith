import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { business } from "@/content/business";
import { createPageMetadata } from "@/lib/seo";

const description =
  "Terms governing use of the KeyGo Locksmith website, estimates, authorization, payment, warranty, and service requests.";
export const metadata: Metadata = createPageMetadata({ title: "Terms of Use", description, path: "/terms-of-use" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" description={description} path="/terms-of-use">
      <p>
        These terms govern use of the website operated by {business.legalName}, doing business as {business.name}. By
        using the website or submitting a request, you agree to these terms. A web request does not guarantee
        availability or create a binding service agreement.
      </p>
      <h2>1. Services and availability</h2>
      <p>
        KeyGo offers mobile automotive, residential, and commercial locksmith work. Service is subject to location,
        technician availability, capability, safe working conditions, authorization, and direct confirmation. KeyGo may
        decline requests outside its area or scope.
      </p>
      <h2>2. Lawful website use</h2>
      <p>
        Do not use the website for unlawful, fraudulent, abusive, automated, or security-disrupting activity; do not
        impersonate another person, send malicious content, scrape personal information, or attempt unauthorized access.
      </p>
      <h2>3. Requests, estimates, and approval</h2>
      <p>
        Website prices are starting points. The final amount can depend on travel, timing, vehicle or lock system,
        hardware condition, parts, labor, and the actual scope. KeyGo will provide a verbal or written estimate and
        obtain approval before work begins or materially expands.
      </p>
      <h2>4. Service-call fee</h2>
      <p>
        If you decline work after a technician arrives and provides pricing, the existing business terms allow a
        non-refundable service-call fee of $59–$89 depending on time and distance. Ask KeyGo to confirm the applicable
        fee before dispatch.
      </p>
      <h2>5. Identification and authorization</h2>
      <ul>
        <li>Automotive: valid photo ID and registration, title, or other ownership proof.</li>
        <li>Residential: valid ID and proof of residence or owner/property-manager authorization.</li>
        <li>Commercial: valid ID and documentation or a contact showing authority for the property.</li>
      </ul>
      <p>KeyGo may refuse work when authority cannot be verified.</p>
      <h2>6. Payment</h2>
      <p>
        Payment methods and timing are confirmed before or at service. The existing business terms allow major credit
        cards and cash, with invoicing for approved business clients by prior arrangement. Payment is due at completion
        unless another arrangement is confirmed.
      </p>
      <h2>7. Warranty</h2>
      <p>
        The owner-provided policy states a one-year workmanship warranty and a one-month remote-battery warranty.
        Coverage is limited to qualifying workmanship or installed-part defects under normal use and excludes misuse,
        abuse, or unauthorized modification. A programmed vehicle key cannot be returned or transferred after coding.
        Contact KeyGo with the receipt and service details for an assessment.
      </p>
      <h2>8. Service methods</h2>
      <p>
        KeyGo prioritizes non-destructive methods when appropriate. Drilling, lock replacement, extra parts, or other
        destructive work requires an explanation of risks and costs plus your approval.
      </p>
      <h2>9. Vehicle limitations</h2>
      <p>
        The current owner-provided scope excludes Volvo and Saab, motorcycle key cutting/programming/diagnostics, RV
        ignition and key work (RV door-opening requests may be considered), and most non-European vehicles made before
        2005. Confirm the exact vehicle before dispatch.
      </p>
      <h2>10. Website disclaimer</h2>
      <p>
        The website is provided “as is” and “as available.” To the extent allowed by law, KeyGo does not promise
        uninterrupted access or that all content is complete for every situation. Nothing on the website replaces an
        on-site assessment or direct service confirmation.
      </p>
      <h2>11. Liability</h2>
      <p>
        To the fullest extent permitted by Washington law, {business.legalName} is not liable for indirect, incidental,
        special, consequential, data, profit, or opportunity losses arising solely from website use. Some limitations
        may not apply in every jurisdiction. Liability is limited only to the extent the law permits.
      </p>
      <h2>12. Intellectual property and third parties</h2>
      <p>
        Website branding, original text, design, and owned media may not be copied for commercial use without
        permission. Third-party services such as WhatsApp and the configured lead provider have separate terms and
        privacy practices.
      </p>
      <h2>13. Governing law</h2>
      <p>
        The existing terms select Washington law and state or federal courts located in Snohomish County, Washington,
        subject to any rights that cannot legally be waived.
      </p>
      <h2>14. Changes and severability</h2>
      <p>
        If a provision is unenforceable, the remaining terms continue to the extent permitted by law. Updates will be
        posted on this page with a revised date.
      </p>
      <h2>15. Contact</h2>
      <p>
        Questions can be sent to <a href={`mailto:${business.email}`}>{business.email}</a> or raised by calling{" "}
        <a href={business.phone.href}>{business.phone.display}</a>.
      </p>
    </LegalPage>
  );
}
