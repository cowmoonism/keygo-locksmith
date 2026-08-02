import { business } from "@/content/business";
import { Icon } from "./Icon";

export function MobileActions() {
  return (
    <div className="floating-buttons" aria-label="Quick contact">
      <a
        className="floating-btn floating-btn-call"
        href={business.phone.href}
        aria-label={`Call ${business.phone.display}`}
      >
        <Icon name="phone" />
      </a>
      <a
        className="floating-btn floating-btn-whatsapp"
        href={business.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message KeyGo on WhatsApp at ${business.whatsapp.display}`}
      >
        <Icon name="whatsapp" />
      </a>
    </div>
  );
}
