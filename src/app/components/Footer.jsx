"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer bg-slate-900 text-white py-10">
      <div className="footer-container flex flex-wrap justify-between gap-8 px-6">

        {/* Brand + Description */}
        <div className="footer-section">
          <h2 className="footer-logo">Aniket Kulkarni</h2>
          <p className="footer-text">
            Interactive platform to explore sorting, searching, and graph algorithms visually.
          </p>
        </div>

       
        

        {/* Connect / Contact with Icons */}
        <div className="footer-section">
          <h3 className="footer-title">Connect</h3>
          <ul className="footer-links flex flex-col gap-2">
            <li className="flex items-center gap-2">
              <FaGithub />
              <a
                href="https://github.com/AniketSunilKulkarni"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaLinkedin />
              <a
                href="https://www.linkedin.com/in/aniket-sunil-kulkarni/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope />
              <a href="mailto:aniket@example.com">
                Email Me
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom mt-8 text-center text-slate-400">
        <p>© {new Date().getFullYear()} Aniket Kulkarni. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
