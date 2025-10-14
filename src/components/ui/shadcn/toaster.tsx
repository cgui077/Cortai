"use client";

import { Toaster } from "sonner";

export function AppToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          background: "white",
          color: "#0F172A",
          borderRadius: "0.5rem",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        },
      }}
    />
  );
}
