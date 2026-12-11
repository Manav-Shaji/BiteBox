import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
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
    <main className="page-shell account-page">
      <section className="account-panel" aria-labelledby="profile-heading">
        <p className="eyebrow">Your BiteBox account</p>
        <h1 id="profile-heading">Welcome, {user.name}</h1>
        <p className="account-description">{user.email}</p>
        <p>{favoriteCount} saved {favoriteCount === 1 ? "dish" : "dishes"}</p>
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
            <p>{user.phone || "No phone number saved"}</p>
            <p>{user.address || "No delivery address saved"}</p>
            {message && <p role="status">{message}</p>}
            <button className="secondary-link" type="button" onClick={() => setEditing(true)}>Edit profile</button>
          </>
        )}
        <div className="d-flex flex-wrap gap-2">
          <Link className="primary-link" to="/">Browse the menu</Link>
          <button className="secondary-link" type="button" onClick={handleLogout}>Sign out</button>
        </div>
      </section>
    </main>
  );
}

export default Profile;
