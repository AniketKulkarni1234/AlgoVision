"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Dynamically import Particles (SSR safe)
const Particles = dynamic(() => import("react-tsparticles"), { ssr: false });

export default function Hero() {
  const messages = [
    {
      title: "Visualize Algorithms Like Never Before.",
      subtitle:
        "Learn, practice, and understand complex data structures & algorithms through interactive animations."
    },
    {
      title: "Step Through Sorting, Searching & Graphs.",
      subtitle:
        "Step-by-step visualization to understand algorithm behavior."
    },
    {
      title: "Make Data Structures Fun!",
      subtitle: "Transform abstract concepts into engaging visual experiences."
    }
  ];

  const [currentMessage, setCurrentMessage] = useState("");
  const [currentSubtitle, setCurrentSubtitle] = useState(messages[0].subtitle);
  const [messageIndex, setMessageIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [buttonClicked, setButtonClicked] = useState(false);
  const [subtitleVisible, setSubtitleVisible] = useState(false);

  // Typewriter Effect
  useEffect(() => {
    const speed = deleting ? 50 : 100;
    const timer = setTimeout(() => {
      if (!deleting) {
        setCurrentMessage(messages[messageIndex].title.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex + 1 === messages[messageIndex].title.length) {
          setDeleting(true);
          setCurrentSubtitle(messages[messageIndex].subtitle);
          setSubtitleVisible(true); // show subtitle with animation
        }
      } else {
        setCurrentMessage(messages[messageIndex].title.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex - 1 === 0) {
          setDeleting(false);
          setMessageIndex((messageIndex + 1) % messages.length);
          setSubtitleVisible(false); // hide subtitle before next
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIndex, deleting, messageIndex, messages]);

  const handleButtonClick = () => {
    setButtonClicked(true);
    setTimeout(() => setButtonClicked(false), 500);
  };

  return (
    <section className="hero-section relative flex flex-col justify-center items-center h-[80vh] text-center px-6 overflow-hidden bg-gradient-to-r from-[#0a0a0a] to-[#1b1f3e] text-white">
      
      {/* Particles Background */}
      <Particles
        options={{
          fullScreen: { enable: false },
          background: { color: { value: "transparent" } },
          particles: {
            number: { value: 50, density: { enable: true, area: 800 } },
            color: { value: "#6a5af9" },
            shape: { type: "circle" },
            opacity: { value: 0.5 },
            size: { value: { min: 1, max: 4 } },
            move: { enable: true, speed: 1, direction: "none", outModes: "bounce" },
            links: { enable: true, distance: 150, color: "#6a5af9", opacity: 0.3, width: 1 }
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: true, mode: "push" }
            },
            modes: { repulse: { distance: 100 }, push: { quantity: 4 } }
          }
        }}
        className="absolute top-0 left-0 w-full h-full -z-10"
      />

      {/* Hero Title */}
      <h1 className="hero-title text-4xl md:text-6xl font-bold mb-6 relative z-10">
        {currentMessage}
        <span className="blinking-cursor">|</span>
      </h1>

      {/* Hero Subtitle with fade-up animation */}
      <p
        className={`hero-subtitle text-lg md:text-xl text-gray-300 mb-8 relative z-10 transition-transform transition-opacity duration-500 ease-out
        ${subtitleVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        {currentSubtitle}
      </p>

      {/* Start Exploring Button */}
      <Link href="/basics/sorting">
        <button
          onClick={handleButtonClick}
          className={`hero-btn px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-400 rounded-lg text-white font-semibold transition-transform duration-300 relative z-10
          ${buttonClicked ? "scale-125 shadow-xl" : "hover:scale-105"}`}
        >
          Start Exploring →
        </button>
      </Link>
    </section>
  );
}
