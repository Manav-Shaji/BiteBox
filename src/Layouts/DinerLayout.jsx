import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import DinerSideNavbar from "../User/components/DinerSideNavbar.jsx";

function DinerLayout(props) {
  return (
    <div>
      <Navbar {...props} />
      <div style={{ display: "flex", minHeight: "70vh" }}>
        <DinerSideNavbar />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DinerLayout;
