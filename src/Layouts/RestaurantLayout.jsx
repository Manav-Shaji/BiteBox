import { Outlet } from "react-router-dom";
import RestaurantNavbar from "../Admin/components/RestaurantNavbar.jsx";
import RestaurantSideNavbar from "../Admin/components/RestaurantSideNavbar.jsx";

function RestaurantLayout() {
  return (
    <div className="dashboard-layout">
      <RestaurantSideNavbar />
      <div className="dashboard-content">
        <RestaurantNavbar />
        <Outlet />
      </div>
    </div>
  );
}

export default RestaurantLayout;
