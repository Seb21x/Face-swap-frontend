import React from "react";
import type { ApiStatus } from "../api";

export default function ResultBox({ status }: { status: ApiStatus | null }) {
  if (!status) return null;

  const isOk = status.status === "ok";
  const statusClass = isOk ? "ok" : "err";
  const headline = isOk ? "OK" : "ERROR";

  return (
    <div className="resultBox">
      <div className="resultTop">
        <div className={`resultStatus ${statusClass}`}>
          {headline}: {status.message}
        </div>
        {status.feature ? <span className="badge">{status.feature}</span> : null}
      </div>

      {status.feature === "emote-recognition" &&
      status.result &&
      typeof (status.result as any).recognized_emote === "string" ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>Rozpoznany emote</div>
          <div
            className="primaryButton"
            style={{
              display: "inline-block",
              marginTop: 8,
              cursor: "default",
              userSelect: "text",
              background: "linear-gradient(135deg, rgba(34,197,94,1), rgba(74,222,128,1))",
            }}
          >
            {(status.result as any).recognized_emote}
          </div>
        </div>
      ) : null}

      {status.result ? (
        <pre className="resultPre">{JSON.stringify(status.result, null, 2)}</pre>
      ) : null}
    </div>
  );
}

