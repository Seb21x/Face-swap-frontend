export type Feature = {
  id: string;
  title: string;
  description: string;
  frontend_path: string;
};

export type ApiStatus<T = unknown> = {
  status: "ok" | "error";
  feature?: string;
  message: string;
  result?: T;
};

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

async function fetchJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);
  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    throw new Error(
      typeof data === "object" && data && "message" in data
        ? String((data as any).message)
        : `Request failed: ${res.status}`,
    );
  }
  return data as T;
}

export function listFeatures(): Promise<Feature[]> {
  return fetchJson<Feature[]>(`${API_BASE_URL}/api/features`, { method: "GET" });
}

export function runFaceSwap(image1: File, image2: File): Promise<ApiStatus> {
  const form = new FormData();
  form.append("image1", image1);
  form.append("image2", image2);

  return fetchJson<ApiStatus>(`${API_BASE_URL}/api/faceswap/`, {
    method: "POST",
    body: form,
  });
}

export function runEmoteRecognition(image: File): Promise<ApiStatus> {
  const form = new FormData();
  form.append("image", image);

  return fetchJson<ApiStatus>(`${API_BASE_URL}/api/emote-recognition/`, {
    method: "POST",
    body: form,
  });
}

