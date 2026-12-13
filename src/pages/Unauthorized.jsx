import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <main className="page-shell empty-state">
      <h1>403 - Unauthorized</h1>
      <p>You do not have permission to access this page.</p>
      <Link className="primary-link" to="/">
        Back to menu
      </Link>
    </main>
  );
}

export default Unauthorized;
