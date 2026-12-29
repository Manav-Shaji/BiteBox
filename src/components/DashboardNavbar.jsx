import { CircleUserRound, LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userLogout } from "../redux/userSlice.js";

function DashboardNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLogout());
    navigate("/login");
  };

  return (
    <header className="dashboard-topbar">
      <Link className="dashboard-brand" to="/" aria-label="BiteBox home"><span className="brand-mark">B</span><span>BiteBox <small>YOUR TABLE, YOUR TASTE</small></span></Link>
      <Link to="/profile" title="My Profile">
        <CircleUserRound size={22} aria-hidden="true" />
        <span>My Profile</span>
      </Link>
      <button type="button" onClick={handleLogout} title="Sign out">
        <LogOut size={22} aria-hidden="true" />
        <span>Sign out</span>
      </button>
    </header>
  );
}

export default DashboardNavbar;
