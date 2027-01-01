// The frame around every MyLad page. It doesn't use HiMaterial, on purpose
import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import "./mylad.css";
import { copyright, links, modes } from "./text";

export default function MyladSite() {
  const [dark, setDark] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "MyLad";
  }, [pathname]);

  return (
    <div className={`mylad ${dark ? "is-dark" : ""}`}>
      <nav aria-label="MyLad">
        <Link to="/mylad">
          <img src="/assets/pics/mylad/logo.png" alt="MyLad home" />
        </Link>
        {links.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>{modes.text}</p>
        <button type="button" onClick={() => setDark(true)}>
          {modes.dark}
        </button>{" "}
        <button type="button" onClick={() => setDark(false)}>
          {modes.light}
        </button>
        <p>{copyright}</p>
      </footer>
    </div>
  );
}
