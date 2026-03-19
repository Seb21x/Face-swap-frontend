import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Faceswap from "./pages/Faceswap";
import EmoteRecognition from "./pages/EmoteRecognition";

export default function App() {
  return (
    <div className="appRoot">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/faceswap" element={<Faceswap />} />
          <Route path="/emote-recognition" element={<EmoteRecognition />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

