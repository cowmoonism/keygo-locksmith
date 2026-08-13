import Image from "next/image";
import { business } from "@/content/business";

export function MobileActions() {
  return (
    <div className="floating-buttons" aria-label="Quick contact">
      <a
        className="floating-btn floating-btn-call"
        href={business.phone.href}
        aria-label={`Call ${business.phone.display}`}
      >
        <Image className="call-icon-white" src="/images/call-icon.svg" width={24} height={24} alt="" />
      </a>
      <a
        className="floating-btn floating-btn-whatsapp"
        href={business.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message KeyGo on WhatsApp at ${business.whatsapp.display}`}
      >
        <Image className="whatsapp-icon-white" src="/images/whatsapp-icon.svg" width={24} height={24} alt="" />
      </a>
    </div>
  );
}
