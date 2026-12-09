"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("ShipYard application error:", error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "16px",
        textAlign: "center",
        padding: "24px",
      }}
    >
      <h1>Something went wrong!</h1>
      <p>We're having trouble loading this page.</p>
      <button
        onClick={() => reset()}
        style={{
          padding: "12px 24px",
          background: "#526fda",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Try Again
      </button>
    </main>
  );
}
