import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function RestaurantSideNavbar() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/menu/manage", label: "Menu items" },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/customers", label: "Customers" }]
      : []),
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
        aria-label="Restaurant administration"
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

export default RestaurantSideNavbar;
