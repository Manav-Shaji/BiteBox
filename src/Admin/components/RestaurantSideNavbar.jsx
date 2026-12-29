import { useSelector } from "react-redux";
import { House, LayoutDashboard, ShoppingBag, Utensils, UsersRound } from "lucide-react";
import DashboardSidebar from "../../components/DashboardSidebar.jsx";

function RestaurantSideNavbar() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/menu/manage", label: "Menu items", icon: Utensils },
    { to: "/account/orders", label: "My Orders", icon: ShoppingBag },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/customers", label: "Accounts", icon: UsersRound }]
      : []),
    { to: "/", label: "Back to menu", icon: House, end: true },
  ];

  return <DashboardSidebar links={links} label="Restaurant administration" id="restaurant-sidebar-navigation" />;
}

export default RestaurantSideNavbar;
