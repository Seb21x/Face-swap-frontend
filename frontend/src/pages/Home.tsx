import React, { useEffect, useState } from "react";
import FeatureCard from "../components/FeatureCard";
import { type Feature, listFeatures } from "../api";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Home() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    listFeatures()
      .then((data) => {
        if (!mounted) return;
        setFeatures(data);
        setLoading(false);
      })
      .catch((e) => {
        if (!mounted) return;
        setError(String(e?.message ?? e));
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Clash Royale - Demo Funkcje</h1>
        <p>
          Wybierz funkcję, żeby zobaczyć podgląd UI + stub backendu. Frontend
          jest gotowy na kolejne moduły (dodawanie nowej strony i endpointu).
        </p>
      </section>

      {error ? (
        <div style={{ marginTop: 16, color: "var(--err)", fontWeight: 800 }}>
          Błąd pobierania funkcji: {error}
        </div>
      ) : null}

      {loading ? (
        <div style={{ marginTop: 18 }}>
          <LoadingSpinner />
        </div>
      ) : null}

      {!loading ? (
        <div className="grid">
          {features.map((f) => (
            <FeatureCard key={f.id} feature={f} />
          ))}
        </div>
      ) : null}

      <div style={{ marginTop: 18, color: "var(--muted)", fontSize: 13 }}>
        Backend działa pod: <span style={{ fontFamily: "monospace" }}>`/api`</span>
        <div style={{ marginTop: 6 }}>
          Szybki start: <Link to="/faceswap">FaceSwap</Link>{" "}
          <span style={{ opacity: 0.6 }}>•</span>{" "}
          <Link to="/emote-recognition">Emote Recognition</Link>
        </div>
      </div>
    </div>
  );
}

