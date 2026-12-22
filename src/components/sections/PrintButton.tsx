"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      className="action outline-action"
      onClick={() => window.print()}
    >
      Print <Printer size={17} />
    </button>
  );
}
