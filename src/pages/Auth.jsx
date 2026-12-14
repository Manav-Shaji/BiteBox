import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DEMO_ADMIN_EMAIL, userLogin, userRegister } from "../redux/userSlice.js";

function Auth({ isRegistering }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage("");

    const normalizedEmail = email.trim().toLowerCase();

    if (isRegistering) {
      const normalizedName = name.trim();
      if (!normalizedName) {
        setErrorMessage("Name is required.");
        return;
      }

      if (password.length < 6) {
        setErrorMessage("Password must be at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setErrorMessage("Passwords do not match.");
        return;
      }

      if (users.some((user) => user.email === normalizedEmail)) {
        setErrorMessage("An account with this email already exists.");
        return;
      }

      const newUser = {
        name: normalizedName,
        email: normalizedEmail,
        password,
        phone: "",
        address: "",
        role: normalizedEmail === DEMO_ADMIN_EMAIL ? "admin" : "user",
      };
      dispatch(userRegister(newUser));
      navigate("/login", { replace: true, state: { registered: true } });
      return;
    }

    const matchingUser = users.find(
      (user) => user.email === normalizedEmail && user.password === password,
    );

    if (!matchingUser) {
      setErrorMessage("Invalid email or password.");
      return;
    }

    dispatch(
      userLogin({
        name: matchingUser.name,
        email: matchingUser.email,
        phone: matchingUser.phone || "",
        address: matchingUser.address || "",
        role: matchingUser.role || "user",
      }),
    );
    navigate(location.state?.from || "/");
  };

  return (
    <main className="page-shell account-page">
      <section className="account-panel" aria-labelledby="account-heading">
        <p className="eyebrow">{isRegistering ? "Join BiteBox" : "Welcome back"}</p>
        <h1 id="account-heading">{isRegistering ? "Create your account" : "Sign in"}</h1>
        <p className="account-description">
          {isRegistering
            ? "Create an account to see your BiteBox profile."
            : "Sign in to continue to your BiteBox profile."}
        </p>
        {location.state?.registered && (
          <p className="account-success" role="status">
            Account created. Sign in with your new details.
          </p>
        )}

        <form className="account-form" onSubmit={handleSubmit}>
          {isRegistering && (
            <label>
              Name
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </label>

          {isRegistering && (
            <label>
              Confirm password
              <input
                type="password"
                name="confirmPassword"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                minLength={6}
                required
              />
            </label>
          )}

          {errorMessage && (
            <p className="account-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button className="checkout-button account-submit" type="submit">
            {isRegistering ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="account-switch">
          {isRegistering ? "Already registered?" : "New to BiteBox?"}{" "}
          <Link to={isRegistering ? "/login" : "/register"}>
            {isRegistering ? "Sign in" : "Create an account"}
          </Link>
        </p>
        <p className="account-demo-note">
          Demo only: account information is stored in this browser and is not secure authentication.
        </p>
        <p className="account-demo-note">Demo administrator: {DEMO_ADMIN_EMAIL}</p>
      </section>
    </main>
  );
}

export default Auth;
