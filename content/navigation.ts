export const primaryNavigation = [
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#coverage", label: "Coverage" },
  { href: "/#process", label: "Process" },
  { href: "/#automotive", label: "What We Do" },
  { href: "/#cases", label: "Cases" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
] as const;

export const processSteps = [
  { title: "Call or Message", description: "Explain the problem and share the service location." },
  {
    title: "Get Quote & ETA",
    description: "Answer a few questions for a coverage, estimate, and arrival-window check.",
  },
  {
    title: "Technician Arrives",
    description: "The technician verifies identity, ownership, or property authorization.",
  },
  {
    title: "Non-Destructive First",
    description: "Non-destructive methods come first; scope changes are discussed before work.",
  },
  {
    title: "Complete & Warranty",
    description: "Review the work, pay the agreed amount, and keep the warranty receipt.",
  },
] as const;
