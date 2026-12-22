import { Outlet } from "react-router-dom";
import RestaurantNavbar from "../Admin/components/RestaurantNavbar.jsx";
import RestaurantSideNavbar from "../Admin/components/RestaurantSideNavbar.jsx";

function RestaurantLayout(props) {
  return (
    <div>
      <RestaurantNavbar {...props} />
      <div style={{ display: "flex", minHeight: "70vh" }}>
        <RestaurantSideNavbar />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default RestaurantLayout;
