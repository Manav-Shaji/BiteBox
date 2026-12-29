import { Outlet } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar.jsx";
import DinerSideNavbar from "../User/components/DinerSideNavbar.jsx";

function DinerLayout() {
  return (
    <div className="dashboard-layout">
      <DinerSideNavbar />
      <div className="dashboard-content">
        <DashboardNavbar />
        <Outlet />
      </div>
    </div>
  );
}

export default DinerLayout;
