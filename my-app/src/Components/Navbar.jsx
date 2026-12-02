function Navbar({ path, onNavigate }) {
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbar">
      <h2>WeatherApp</h2>

      <div className="nav-links">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={path === href ? "active" : undefined}
            aria-current={path === href ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(href);
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
