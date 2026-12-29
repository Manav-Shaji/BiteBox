import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Heart, Mail, MapPin, Pencil, Phone, LogOut, UserRound } from "lucide-react";
import { profileUpdated, userLogout } from "../redux/userSlice.js";

function Profile({ user, favoriteCount }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogout = () => {
    dispatch(userLogout());
    navigate("/");
  };

  const handleProfileSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();
    if (!name) {
      setMessage("Please enter your name.");
      return;
    }

    dispatch(
      profileUpdated({
        name,
        phone: String(formData.get("phone")).trim(),
        address: String(formData.get("address")).trim(),
      }),
    );
    setMessage("Profile saved.");
    setEditing(false);
  };

  return (
    <main className="page-shell premium-page premium-profile">
      <section className="account-panel" aria-labelledby="profile-heading">
        <div className="premium-profile-heading">
          <span className="premium-profile-avatar">{user.name?.trim() ? user.name.trim().charAt(0).toUpperCase() : <UserRound size={28} aria-hidden="true" />}</span>
          <div><p className="eyebrow">YOUR BITEBOX ACCOUNT</p><h1 id="profile-heading">Welcome, {user.name}</h1><p className="account-description"><Mail size={15} aria-hidden="true" /> {user.email}</p></div>
        </div>
        <Link className="premium-profile-saved" to="/favorites"><Heart size={22} aria-hidden="true" /><span><strong>{favoriteCount}</strong> saved {favoriteCount === 1 ? "dish" : "dishes"}</span></Link>
        {editing ? (
          <form className="account-form" onSubmit={handleProfileSubmit}>
            <label>
              Name
              <input name="name" defaultValue={user.name} required />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" defaultValue={user.phone || ""} />
            </label>
            <label>
              Delivery address
              <textarea name="address" defaultValue={user.address || ""} rows="3" />
            </label>
            {message && <p role="status">{message}</p>}
            <button className="checkout-button" type="submit">Save profile</button>
            <button className="secondary-link" type="button" onClick={() => setEditing(false)}>Cancel</button>
          </form>
        ) : (
          <>
            <div className="premium-contact-grid">
              <div><Phone size={20} aria-hidden="true" /><span><small>Phone</small><strong>{user.phone || "No phone number saved"}</strong></span></div>
              <div><MapPin size={20} aria-hidden="true" /><span><small>Delivery address</small><strong>{user.address || "No delivery address saved"}</strong></span></div>
            </div>
            {message && <p role="status">{message}</p>}
            <button className="secondary-link" type="button" onClick={() => setEditing(true)}><Pencil size={16} aria-hidden="true" /> Edit profile</button>
          </>
        )}
        <div className="account-actions">
          <Link className="primary-link" to="/">Browse the menu</Link>
          <button className="secondary-link" type="button" onClick={handleLogout}><LogOut size={16} aria-hidden="true" /> Sign out</button>
        </div>
      </section>
    </main>
  );
}

export default Profile;
