import React from "react";
import { Link } from "react-router-dom";
import type { Feature } from "../api";

export default function FeatureCard({ feature }: { feature: Feature }) {
  const icon = feature.id === "faceswap" ? "🧩" : "🤖";
  const tag = feature.id === "faceswap" ? "FaceSwap" : "Emote AI";

  return (
    <div className="card" style={{ maxWidth: 520 }}>
      <div className="cardTitleRow">
        <h3 className="cardTitle" style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span aria-hidden="true">{icon}</span>
          {feature.title}
        </h3>
        <span className="tag">{tag}</span>
      </div>

      <div className="cardDesc">{feature.description}</div>

      <div className="cardActions">
        <Link to={feature.frontend_path} className="primaryButton">
          Uruchom
        </Link>
      </div>
    </div>
  );
}

