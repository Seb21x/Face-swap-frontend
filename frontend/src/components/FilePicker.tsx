import React, { useId, useMemo, useRef, useState, useEffect } from "react";

export default function FilePicker({
  label,
  hint,
  accept,
  file,
  onFileChange,
}: {
  label: string;
  hint?: string;
  accept: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const isImage = useMemo(() => {
    if (!file) return false;
    return file.type.startsWith("image/");
  }, [file]);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    if (!isImage) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file, isImage]);

  function pickFile() {
    inputRef.current?.click();
  }

  return (
    <div
      className={`dropZone ${dragging ? "dropZoneDragging" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={pickFile}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") pickFile();
      }}
      onDragEnter={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);

        const f = e.dataTransfer.files?.[0] ?? null;
        onFileChange(f);
      }}
    >
      <div className="dropTitle">
        <strong>{label}</strong>
        {file ? <span className="tag">Wczytano</span> : <span className="tag">Wybierz plik</span>}
      </div>
      <div className="dropHint">{hint ?? "Kliknij lub przeciągnij plik tutaj."}</div>

      {file ? (
        <div className="previewRow" style={{ marginTop: 8 }}>
          {previewUrl ? (
            <img className="previewImg" src={previewUrl} alt="preview" />
          ) : (
            <div
              className="previewImg"
              style={{
                display: "grid",
                placeItems: "center",
                padding: 10,
                color: "rgba(255,255,255,.85)",
                fontWeight: 900,
                fontSize: 12.5,
              }}
            >
              FILE
            </div>
          )}

          <div className="metaCol">
            <div className="fileName">{file.name}</div>
            <div className="fileSize">
              {Math.max(0, Math.round(file.size / 1024))} KB • {file.type || "unknown"}
            </div>
            <button
              type="button"
              className="secondaryButton"
              onClick={(e) => {
                e.stopPropagation();
                onFileChange(null);
              }}
              style={{ width: "fit-content" }}
            >
              Usuń
            </button>
          </div>
        </div>
      ) : null}

      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept={accept}
        style={{ display: "none" }}
        onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          onFileChange(f);
        }}
      />
    </div>
  );
}

