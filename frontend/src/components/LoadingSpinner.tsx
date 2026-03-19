import React from "react";

export default function LoadingSpinner({ text }: { text?: string }) {
  return (
    <div className="spinner">
      <span className="spinnerDot" />
      <span style={{ fontWeight: 850, fontSize: 13 }}>{text ?? "Ładowanie..."}</span>
    </div>
  );
}

