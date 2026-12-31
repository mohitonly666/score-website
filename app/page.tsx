"use client";

import { useEffect, useRef, useState } from "react";
import "./globals.css";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Play intro sound
  const playIntroSound = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = 0;
    audio.volume = 0.35;

    audio.play().catch(() => {
      console.log("Sound playback was blocked.");
    });
  };

  // Intro animation timer
  useEffect(() => {
    playIntroSound();

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Intro Audio */}
      <audio
        ref={audioRef}
        src="/score_intro_sound.wav"
        preload="auto"
      />

      {/* Opening Animation */}
      {showIntro && (
        <div className="intro-screen">
          <div className="intro-glow"></div>

          <div className="intro-brand">
            <h1 className="intro-name">SCORE</h1>
            <div className="intro-logo">S</div>
          </div>

          <p className="intro-tagline">
            UNLOCK YOUR POTENTIAL
          </p>
        </div>
      )}

      {/* Main Website */}
      <main className="website-home">

        {/* Navigation Bar */}
        <nav className="navbar">
          <h2 className="brand">SCORE</h2>
        </nav>

        {/* Exam Selection */}
        <div className="exam-options">

          <a href="/neet" className="exam-btn">
            🩺 NEET
          </a>

          <a href="/jee" className="exam-btn">
            ⚙️ JEE
          </a>

        </div>

        {/* Hero Section */}
        <section className="hero">

          <h1>
            Welcome to <span>SCORE</span>
          </h1>

          <p>
            UNLOCK YOUR POTENTIAL
          </p>

        </section>

      </main>
    </>
  );
}