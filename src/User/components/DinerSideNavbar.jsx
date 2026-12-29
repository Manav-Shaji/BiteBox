import { Heart, House, LayoutDashboard, ShoppingBag } from "lucide-react";
import DashboardSidebar from "../../components/DashboardSidebar.jsx";
import { useSelector } from "react-redux";

function DinerSideNavbar() {
  const user = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/account/dashboard", label: "My Dashboard", icon: LayoutDashboard },
    { to: "/account/orders", label: "My Orders", icon: ShoppingBag },
    { to: "/favorites", label: "Favorites", icon: Heart },
    ...(["admin", "seller"].includes(user?.role)
      ? [{ to: "/dashboard", label: "Restaurant dashboard", icon: LayoutDashboard }]
      : []),
    { to: "/", label: "Back to menu", icon: House, end: true },
  ];

  return <DashboardSidebar links={links} label="Diner navigation" id="diner-sidebar-navigation" />;
}

export default DinerSideNavbar;
