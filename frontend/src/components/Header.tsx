import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="headerInner">
        <div className="brand">
          <div className="brandMark">C</div>
          <div className="brandTitle">
            <strong>Clash Royale</strong>
            <span>Demo funkcje</span>
          </div>
        </div>

        <nav className="nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "navLink navLinkActive" : "navLink")}
          >
            Start
          </NavLink>
          <NavLink
            to="/faceswap"
            className={({ isActive }) => (isActive ? "navLink navLinkActive" : "navLink")}
          >
            FaceSwap
          </NavLink>
          <NavLink
            to="/emote-recognition"
            className={({ isActive }) => (isActive ? "navLink navLinkActive" : "navLink")}
          >
            Emote Recognition
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

