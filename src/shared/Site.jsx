// The frame around every page of a brand: theme, top bar and footer.
// Each brand passes in its own details from its site.js file.
import { Fragment, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import "./himaterial.css";
import "../motion/motion.css";
import Reveal from "../motion/Reveal";
import Icon from "./Icon";
import Avatar from "../account/Avatar";
import { useAuth } from "../account/AuthContext";
import { useTheme } from "../themes/ThemeContext";

export default function Site({ site }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { currentUser } = useAuth();
  const { look } = useTheme();
  const accountLabel = currentUser ? "Your HiAccount" : "Log-in";

  // Start each page at the top, with the phone menu closed
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className={`hm ${look.className}`} style={look.style}>
      {look.wallpaper && (
        <div
          className="hm-wallpaper"
          style={{ backgroundImage: `url("${look.wallpaper}")` }}
        />
      )}

      <div className="hm-content">
        <nav className="hm-panel hm-bar" aria-label={site.name}>
          {/* Every brand has the same way back to the main site */}
          {site.home !== "/" && (
            <Link to="/" className="hm-bar-button hm-bar-back" aria-label="Back to HiEnterprises™">
              <Icon name="arrow_back" />
            </Link>
          )}
          <Link to={site.home} className="hm-bar-logo">
            <img src={site.logo} alt={`${site.name} home`} />
          </Link>
          <div className={`hm-bar-links ${menuOpen ? "is-open" : ""}`}>
            {site.links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === site.home}>
                <Icon name={link.icon} />
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="hm-bar-icons">
            <NavLink
              to="/themes"
              className="hm-bar-button"
              aria-label="Themes"
              title="Themes"
            >
              <Icon name="palette" />
            </NavLink>
            <NavLink
              to={currentUser ? "/account" : "/login"}
              className="hm-bar-button"
              aria-label={accountLabel}
              title={accountLabel}
            >
              <Avatar />
            </NavLink>
            <button
              type="button"
              className="hm-bar-button hm-bar-menu"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </nav>

        {/* Keyed by address, so each page plays its entrance */}
        <Fragment key={pathname}>
          <Outlet context={site} />
        </Fragment>

        <footer className="hm-panel hm-footer">
          <p>
            Copyright © The Highland Cafe™ Ltd. 2017-{new Date().getFullYear()}.
            All rights reserved.
          </p>
        </footer>
      </div>
      <Reveal />
    </div>
  );
}
