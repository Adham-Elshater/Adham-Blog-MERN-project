import ThemeToggle from "./ThemeToggle";
import { Link, useLocation } from "react-router-dom";
import "./Layout.css"; // CSS للـ navbar لو حابب

export default function Layout({ children }) {
  const location = useLocation();

  // نخفي الـ navbar في صفحات login و register
  const hideNavbar = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="app-container">
      {!hideNavbar && (
        <header className="navbar">
          <h1>My Blog</h1>
          <nav>
            <Link to="/home" className="nav-button">Home</Link>
            <Link to="/create" className="nav-button">Create</Link>
            <Link to="/posts" className="nav-button">View Posts</Link>
            <Link to="/login" className="nav-button">Logout</Link>
          </nav>
        </header>
      )}

      <main className="content">{children}</main>
    </div>
  );
}
