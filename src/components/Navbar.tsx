import { useState, useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";

// Styles CSS intégrés
const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    background: 'rgba(10, 10, 10, 0.85)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    zIndex: 1000,
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '72px',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#ffffff',
    textDecoration: 'none',
    background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  navList: {
    display: 'flex',
    gap: '32px',
    alignItems: 'center',
  },
  navLink: {
    color: '#e0e0e0',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '1rem',
    position: 'relative',
    padding: '4px 0',
  },
  navLinkActive: {
    color: '#ffffff',
    fontWeight: '600',
  },
  navLinkHover: {
    color: '#ffffff',
  },
  underline: {
    content: '""',
    position: 'absolute',
    bottom: '0',
    left: '0',
    width: '0',
    height: '2px',
    background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
    transition: 'width 0.3s ease',
  },
  underlineVisible: {
    width: '100%',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '24px',
    height: '20px',
    cursor: 'pointer',
  },
  bar: {
    width: '100%',
    height: '2px',
    background: '#ffffff',
    borderRadius: '2px',
    transition: 'all 0.3s ease',
  },
  // Mobile menu
  mobileMenu: {
    position: 'fixed',
    top: '72px',
    left: 0,
    width: '100%',
    background: 'rgba(15, 15, 15, 0.95)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '24px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    zIndex: 999,
  },
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const location = useLocation();

  // Fermer le menu mobile quand on change de page
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: "Accueil", path: "/" },
    { name: "À propos", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          WebSolutions
        </Link>

        {/* Menu desktop */}
        <div style={styles.navList}>
          {navItems.map((item) => (
            <div key={item.path} style={{ position: 'relative' }}>
              <Link
                to={item.path}
                style={{
                  ...styles.navLink,
                  ...(location.pathname === item.path ? styles.navLinkActive : {}),
                  ...(hoveredLink === item.path ? styles.navLinkHover : {}),
                }}
                onMouseEnter={() => setHoveredLink(item.path)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {item.name}
                <div
                  style={{
                    ...styles.underline,
                    ...(hoveredLink === item.path || location.pathname === item.path
                      ? styles.underlineVisible
                      : {}),
                  }}
                ></div>
              </Link>
            </div>
          ))}
        </div>

        {/* Hamburger (mobile) */}
        <div
          style={{
            ...styles.hamburger,
            display: 'none',
          }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div
            style={{
              ...styles.bar,
              transform: isMenuOpen ? 'rotate(-45deg) translate(-6px, 6px)' : 'none',
            }}
          ></div>
          <div
            style={{
              ...styles.bar,
              opacity: isMenuOpen ? 0 : 1,
            }}
          ></div>
          <div
            style={{
              ...styles.bar,
              transform: isMenuOpen ? 'rotate(45deg) translate(-6px, -6px)' : 'none',
            }}
          ></div>
        </div>
      </div>

      {/* Menu mobile (invisible par défaut) */}
      {isMenuOpen && (
        <div style={styles.mobileMenu}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...styles.navLink,
                color: location.pathname === item.path ? '#ffffff' : '#e0e0e0',
                fontWeight: location.pathname === item.path ? '600' : '500',
                fontSize: '1.25rem',
                padding: '12px 0',
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}

      {/* Media query simulée avec style conditionnel (pour mobile) */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .hamburger {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
}