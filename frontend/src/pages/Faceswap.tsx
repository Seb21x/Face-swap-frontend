import React, { useState } from "react";
import { Link } from "react-router-dom";
import ResultBox from "../components/ResultBox";
import { runFaceSwap, type ApiStatus } from "../api";
import FilePicker from "../components/FilePicker";

export default function Faceswap() {
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [status, setStatus] = useState<ApiStatus | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!image1 || !image2) {
      setStatus({
        status: "error",
        feature: "faceswap",
        message: "Wybierz dwie grafiki: image1 oraz image2.",
      });
      return;
    }

    setBusy(true);
    setStatus(null);
    try {
      const res = await runFaceSwap(image1, image2);
      setStatus(res);
    } catch (err: any) {
      setStatus({
        status: "error",
        feature: "faceswap",
        message: String(err?.message ?? err),
      });
    } finally {
      setBusy(false);
    }
  }

  const canSubmit = !!image1 && !!image2 && !busy;

  return (
    <div>
      <div className="pageTop">
        <div className="pageTitle">
          <h2>FaceSwap</h2>
          <span>Demo UI: wysyła pliki do backendu (stub). Docelowo podłączysz model ML.</span>
        </div>
        <Link to="/" className="secondaryButton" style={{ width: "fit-content" }}>
          Wróć
        </Link>
      </div>

      <form onSubmit={onSubmit}>
        <div className="split">
          <FilePicker
            label="image1"
            accept="image/*"
            hint="Oryginalna twarz (źródło)."
            file={image1}
            onFileChange={setImage1}
          />
          <FilePicker
            label="image2"
            accept="image/*"
            hint="Twarz do podmiany (docelowa)."
            file={image2}
            onFileChange={setImage2}
          />
        </div>

        <div className="row" style={{ marginTop: 16 }}>
          <div style={{ color: "var(--muted)", fontSize: 13 }}>
            {canSubmit ? "Gotowe do wysłania." : "Wybierz oba pliki, aby uruchomić."}
          </div>
          <button className="primaryButton" disabled={!canSubmit} type="submit">
            {busy ? "Przetwarzanie..." : "Wyślij do backendu"}
          </button>
        </div>
      </form>

      <ResultBox status={status} />
    </div>
  );
}

