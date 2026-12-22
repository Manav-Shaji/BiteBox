import { NavLink } from "react-router-dom";

function DinerSideNavbar() {
  const links = [
    { to: "/account/dashboard", label: "My dashboard" },
    { to: "/account/orders", label: "Food orders" },
    { to: "/favorites", label: "Favorites" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <aside
      style={{
        minWidth: "200px",
        padding: "1.25rem",
        borderRight: "1px solid rgba(128,128,128,0.25)",
      }}
    >
      <nav
        aria-label="Diner navigation"
        style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
      >
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to}>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default DinerSideNavbar;
