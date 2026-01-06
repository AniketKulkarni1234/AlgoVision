"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const menuRef = useRef(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderArrow = (menuName) => (
    <span className={`dropdown-arrow ${openMenu === menuName ? "rotate" : ""}`}>
      ▾
    </span>
  );

  return (
    <nav className="navbar" ref={menuRef}>
      <h1 className="navbar-logo-text">AlgoVision</h1>

      <div className="nav-links">
        <Link href="/">Home</Link>

        {/* BASICS */}
        <div
          className="dropdown-wrapper"
          onMouseEnter={() => setOpenMenu("basics")}
          onMouseLeave={() => openMenu !== "basics-click" && setOpenMenu(null)}
          onClick={() => toggleMenu("basics-click")}
        >
          <span className="dropdown-label">
            Basics {renderArrow("basics")}
          </span>
          {(openMenu === "basics" || openMenu === "basics-click") && (
            <div className="dropdown-menu animate-dropdown">
              <Link href="/basics/sorting">Sorting Algorithms</Link>
              <Link href="/basics/searching">Searching Algorithms</Link>
            </div>
          )}
        </div>

        {/* PATHFINDING */}
        <div
          className="dropdown-wrapper"
          onMouseEnter={() => setOpenMenu("path")}
          onMouseLeave={() => openMenu !== "path-click" && setOpenMenu(null)}
          onClick={() => toggleMenu("path-click")}
        >
          <span className="dropdown-label">
            Pathfinding {renderArrow("path")}
          </span>
          {(openMenu === "path" || openMenu === "path-click") && (
            <div className="dropdown-menu animate-dropdown">
              <Link href="/pathfinding/Shortest">Shortest Path</Link>
            </div>
          )}
        </div>

        {/* TREES */}
        <div
          className="dropdown-wrapper"
          onMouseEnter={() => setOpenMenu("trees")}
          onMouseLeave={() => openMenu !== "trees-click" && setOpenMenu(null)}
          onClick={() => toggleMenu("trees-click")}
        >
          <span className="dropdown-label">
            Trees {renderArrow("trees")}
          </span>
          {(openMenu === "trees" || openMenu === "trees-click") && (
            <div className="dropdown-menu animate-dropdown">
              <Link href="/trees/bst">Binary Search Tree</Link>
              <Link href="/trees/avl">AVL Tree</Link>
              <Link href="/trees/heap">Heap Tree</Link>
            </div>
          )}
        </div>

        {/* GRAPHS */}
        <div
          className="dropdown-wrapper"
          onMouseEnter={() => setOpenMenu("graphs")}
          onMouseLeave={() => openMenu !== "graphs-click" && setOpenMenu(null)}
          onClick={() => toggleMenu("graphs-click")}
        >
          <span className="dropdown-label">
            Graphs {renderArrow("graphs")}
          </span>
          {(openMenu === "graphs" || openMenu === "graphs-click") && (
            <div className="dropdown-menu dropdown-right animate-dropdown">
              <Link href="/graphs/Construction">Graph Construction</Link>
              <Link href="/graphs/Traversal">Traversal Algorithms</Link>
              <Link href="/graphs/MST">Minimum Spanning Tree (MST)</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
