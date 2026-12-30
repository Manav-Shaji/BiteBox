import { useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Heart, LockKeyhole, Mail, ShoppingBag, UserRound, UtensilsCrossed } from "lucide-react";
import authFood from "../assets/auth-food.webp";
import "./Auth.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userLogin, userRegister } from "../redux/userSlice.js";

function Auth({ isRegistering }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const navigate = useNavigate();
  const location = useLocation();

  function registerAccount(normalizedEmail) {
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
      role: "user",
    };
    dispatch(userRegister(newUser));
    navigate("/login", { replace: true, state: { registered: true, from: location.state?.from } });
    return;
  }

  function loginAccount(normalizedEmail) {
    const matchingUser = users.find(
      (user) => user.email === normalizedEmail && user.password === password,
    );

    if (!matchingUser) {
      setErrorMessage("Invalid email or password.");
      return;
    }

    if (matchingUser.status === "Inactive") {
      setErrorMessage("This account is inactive.");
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
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage("");

    const normalizedEmail = email.trim().toLowerCase();
    if (isRegistering) {
      registerAccount(normalizedEmail);
    } else {
      loginAccount(normalizedEmail);
    }
  };

  return (
    <main className="page-shell bitebox-auth-page">
      <div className={isRegistering ? "bitebox-auth-layout is-registering" : "bitebox-auth-layout"}>
        <aside className="bitebox-auth-story" aria-label="Discover BiteBox">
          <img className="bitebox-auth-photo" src={authFood} alt="A table of freshly prepared dishes" decoding="async" />
          <div className="bitebox-auth-shade" />
          <div className="bitebox-auth-story-content">
            <span className="bitebox-auth-edition"><UtensilsCrossed size={17} aria-hidden="true" /> THE BITEBOX TABLE</span>
            <div>
              <p className="bitebox-auth-kicker">Find your next favourite.</p>
              <h2>Good food.<br />Better days.</h2>
              <p>A little something for every craving. Explore our menu, save what you love and make your next meal your own.</p>
              <div className="bitebox-auth-perks">
                <span><Heart size={17} aria-hidden="true" /> Save favourites</span>
                <span><ShoppingBag size={17} aria-hidden="true" /> Order with ease</span>
              </div>
            </div>
          </div>
        </aside>

        <section className="account-panel bitebox-auth-panel" aria-labelledby="account-heading">
          <Link className="bitebox-auth-back" to="/"><ArrowLeft size={16} aria-hidden="true" /> Back to menu</Link>
          <div className="bitebox-auth-brand">
            <span className="brand-mark">B</span>
            <span>BiteBox <small>YOUR TABLE, YOUR TASTE</small></span>
          </div>
          <div className="bitebox-auth-heading">
            <p className="eyebrow">{isRegistering ? "A seat at our table" : "Welcome back"}</p>
            <h1 id="account-heading">{isRegistering ? "Create your account" : "Sign in to BiteBox"}</h1>
            <p className="account-description">
              {isRegistering
                ? "Make your own menu of favourites and keep every order in one place."
                : "Pick up where you left off. Your favourites and orders are waiting."}
            </p>
          </div>
          {location.state?.registered && (
            <p className="account-success bitebox-auth-feedback" role="status">
              Account created. Sign in with your new details.
            </p>
          )}

          <form className="account-form bitebox-auth-form" onSubmit={handleSubmit}>
            {isRegistering && (
              <div className="bitebox-auth-field">
                <label htmlFor="auth-name">Full name</label>
                <div className="bitebox-auth-input">
                  <UserRound size={18} aria-hidden="true" />
                  <input id="auth-name" type="text" name="name" autoComplete="name" placeholder="Your full name" value={name} onChange={(event) => setName(event.target.value)} required />
                </div>
              </div>
            )}

            <div className="bitebox-auth-field">
              <label htmlFor="auth-email">Email address</label>
              <div className="bitebox-auth-input">
                <Mail size={18} aria-hidden="true" />
                <input id="auth-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            </div>

            <div className="bitebox-auth-field">
              <label htmlFor="auth-password">Password</label>
              <div className="bitebox-auth-input">
                <LockKeyhole size={18} aria-hidden="true" />
                <input id="auth-password" type={showPassword ? "text" : "password"} name="password" autoComplete={isRegistering ? "new-password" : "current-password"} placeholder={isRegistering ? "At least 6 characters" : "Enter your password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} required />
                <button type="button" className="bitebox-auth-visibility" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {isRegistering && (
              <div className="bitebox-auth-field">
                <label htmlFor="auth-confirm">Confirm password</label>
                <div className="bitebox-auth-input">
                  <LockKeyhole size={18} aria-hidden="true" />
                  <input id="auth-confirm" type={showConfirmPassword ? "text" : "password"} name="confirmPassword" autoComplete="new-password" placeholder="Re-enter your password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength={6} required />
                  <button type="button" className="bitebox-auth-visibility" aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} aria-pressed={showConfirmPassword} onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
              </div>
            )}

            {errorMessage && (
              <p className="account-error bitebox-auth-feedback" role="alert">{errorMessage}</p>
            )}

            <button className="checkout-button account-submit bitebox-auth-submit" type="submit">
              {isRegistering ? "Create account" : "Sign in"} <ArrowRight size={19} aria-hidden="true" />
            </button>
          </form>

          <p className="account-switch bitebox-auth-switch">
            {isRegistering ? "Already registered?" : "New to BiteBox?"}{" "}
            <Link to={isRegistering ? "/login" : "/register"} state={{ from: location.state?.from }}>
              {isRegistering ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

export default Auth;
