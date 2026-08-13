"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { business } from "@/content/business";
import { primaryNavigation } from "@/content/navigation";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="header">
      <div className="header-container">
        <Link className="brand" href="/" aria-label={`${business.name} home`} onClick={() => setIsOpen(false)}>
          <Image className="logo-img" src="/images/logo.webp" width={536} height={321} priority alt={business.name} />
        </Link>
        <nav id="primary-navigation" className={`nav${isOpen ? " active" : ""}`} aria-label="Primary navigation">
          <ul className="nav-list">
            {primaryNavigation.map((item, index) => (
              <li key={item.href}>
                <Link ref={index === 0 ? firstLinkRef : undefined} href={item.href} onClick={() => setIsOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a className="header-cta" href={business.phone.href} aria-label={`Call KeyGo at ${business.phone.display}`}>
          <Image className="call-icon" src="/images/call-icon.svg" width={16} height={16} alt="" />
          <span>Call Now</span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className={`mobile-menu-toggle${isOpen ? " active" : ""}`}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        {isOpen ? (
          <button className="menu-backdrop" type="button" aria-label="Close menu" onClick={() => setIsOpen(false)} />
        ) : null}
      </div>
    </header>
  );
}
