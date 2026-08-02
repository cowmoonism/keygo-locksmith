"use client";

import { useEffect } from "react";

export default function ErrorPage({
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}) {
  useEffect(() => {
    // Error contents are intentionally not logged because a failed request could include personal data.
  }, []);
  return (
    <section className="status-page">
      <div className="container">
        <p className="eyebrow">Temporary problem</p>
        <h1>This page could not be loaded</h1>
        <p>Please try again. If you need service now, use the call button.</p>
        <button className="btn btn-primary" type="button" onClick={reset}>
          Try again
        </button>
      </div>
    </section>
  );
}
