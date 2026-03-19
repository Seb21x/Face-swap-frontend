import React, { useState } from "react";
import { Link } from "react-router-dom";
import ResultBox from "../components/ResultBox";
import { runEmoteRecognition, type ApiStatus } from "../api";
import FilePicker from "../components/FilePicker";

export default function EmoteRecognition() {
  const [image, setImage] = useState<File | null>(null);
  const [status, setStatus] = useState<ApiStatus | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!image) {
      setStatus({
        status: "error",
        feature: "emote-recognition",
        message: "Wybierz obraz (zdjęcie/bitmapę) do rozpoznania.",
      });
      return;
    }

    setBusy(true);
    setStatus(null);
    try {
      const res = await runEmoteRecognition(image);
      setStatus(res);
    } catch (err: any) {
      setStatus({
        status: "error",
        feature: "emote-recognition",
        message: String(err?.message ?? err),
      });
    } finally {
      setBusy(false);
    }
  }

  const canSubmit = !!image && !busy;

  return (
    <div>
      <div className="pageTop">
        <div className="pageTitle">
          <h2>Emote Recognition</h2>
          <span>Demo UI: wysyła plik do backendu (stub). Docelowo podłączysz model.</span>
        </div>
        <Link to="/" className="secondaryButton" style={{ width: "fit-content" }}>
          Wróć
        </Link>
      </div>

      <form onSubmit={onSubmit}>
        <FilePicker
          label="image"
          accept="image/*"
          hint="Zrzut ekranu/obraz z emotką."
          file={image}
          onFileChange={setImage}
        />

        <div className="row" style={{ marginTop: 16 }}>
          <div style={{ color: "var(--muted)", fontSize: 13 }}>
            {canSubmit ? "Gotowe do wysłania." : "Wybierz obraz, aby uruchomić."}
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

