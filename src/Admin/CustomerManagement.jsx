import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  changeUserRole,
  changeUserStatus,
  USER_ROLES,
} from "../redux/userSlice.js";


const EMPTY_LIST = [];

function CustomerManagement() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users || EMPTY_LIST);
  const [feedback, setFeedback] = useState("");
  const feedbackTimer = useRef(null);
  const showFeedback = (message) => {
    setFeedback(message);
    window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setFeedback(""), 2500);
  };

  const handleRoleChange = (email, role) => {
    dispatch(changeUserRole({ email, role }));
    showFeedback(`Updated role for ${email} to ${role}.`);
  };

  const handleStatusToggle = (user) => {
    const nextStatus = user.status === "Inactive" ? "Active" : "Inactive";
    dispatch(changeUserStatus({ email: user.email, status: nextStatus }));
    showFeedback(`Updated ${user.email} status to ${nextStatus}.`);
  };

  return (
    <main className="page-shell dashboard-page premium-accounts">
      <header className="page-heading">
        <p className="eyebrow">Administration</p>
        <h1>Accounts</h1>
        <p className="premium-subtitle">Manage account roles and access status.</p>
      </header>

      {feedback && (
        <div className="premium-account-toast" role="status" aria-live="polite"><CheckCircle2 size={19} aria-hidden="true" />{feedback}</div>
      )}

      <div className="premium-account-table dashboard-table-scroll">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th >Name</th>
              <th >Email</th>
              <th >Role</th>
              <th >Status</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="premium-table-empty">
                  No registered accounts yet.
                </td>
              </tr>
            ) : (
              users.map((user) => {
                const status = user.status || "Active";
                return (
                  <tr key={user.email}>
                    <td >
                      {user.name || "N/A"}
                    </td>
                    <td >
                      {user.email}
                    </td>
                    <td >
                      <select
                        aria-label={`Role for ${user.email}`}
                        value={user.role || "user"}
                        disabled={user.role === "admin"}
                        onChange={(event) =>
                          handleRoleChange(user.email, event.target.value)
                        }
                      >
                        {USER_ROLES.map((role) => (
                          <option key={role} value={role}>
                            {role.charAt(0).toUpperCase() + role.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td >
                      <button
                        type="button"
                        className="premium-status-toggle"
                        role="switch"
                        aria-checked={status === "Active"}
                        disabled={user.role === "admin"}
                        onClick={() => handleStatusToggle(user)}
                        aria-label={`Toggle status for ${user.email}`}
                      >
                        <span className="premium-toggle-track" aria-hidden="true"><span /></span>
                        <span>{status}</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default CustomerManagement;
