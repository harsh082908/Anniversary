"use client";
import { useEffect } from "react";

export default function BackgroundAudio() {
  useEffect(() => {
    const audio = document.getElementById("bg-audio");
    if (!audio) return;
    const playAudio = () => {
      audio.play();
      window.removeEventListener("click", playAudio);
      window.removeEventListener("keydown", playAudio);
    };
    window.addEventListener("click", playAudio);
    window.addEventListener("keydown", playAudio);
    audio.play().catch(() => {});
    return () => {
      window.removeEventListener("click", playAudio);
      window.removeEventListener("keydown", playAudio);
    };
  }, []);
  return (
    <audio
      id="bg-audio"
      src="/audio/Background.mp3"
      autoPlay
      loop
      controls={false}
      style={{ display: "none" }}
    />
  );
}
