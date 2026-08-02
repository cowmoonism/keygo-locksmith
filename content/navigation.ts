export const primaryNavigation = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service areas" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const processSteps = [
  { title: "Call or message", description: "Explain the lock or key problem and share the service location." },
  {
    title: "Get an estimate and ETA",
    description: "Answer a few questions so KeyGo can confirm coverage, an estimate, and an arrival window.",
  },
  {
    title: "Meet the technician",
    description: "The technician confirms identity, ownership, or property authorization before work starts.",
  },
  {
    title: "Review the approach",
    description: "Non-destructive methods come first. Any change in scope is discussed before continuing.",
  },
  {
    title: "Complete the service",
    description: "Review the completed work, pay the agreed amount, and keep the receipt for warranty support.",
  },
] as const;
