import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  changeUserRole,
  changeUserStatus,
  USER_ROLES,
} from "../redux/userSlice.js";

function CustomerManagement() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users || []);
  const [feedback, setFeedback] = useState("");

  const handleRoleChange = (email, role) => {
    dispatch(changeUserRole({ email, role }));
    setFeedback(`Updated role for ${email} to ${role}.`);
  };

  const handleStatusToggle = (user) => {
    const nextStatus = user.status === "Inactive" ? "Active" : "Inactive";
    dispatch(changeUserStatus({ email: user.email, status: nextStatus }));
    setFeedback(`Updated ${user.email} status to ${nextStatus}.`);
  };

  return (
    <main className="page-shell" style={{ padding: "2rem" }}>
      <header className="page-heading">
        <p className="eyebrow">Administration</p>
        <h1>Customer & staff accounts</h1>
      </header>

      {feedback && (
        <p role="status" style={{ marginBottom: "1rem", fontWeight: 600 }}>
          {feedback}
        </p>
      )}

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid currentColor" }}>Name</th>
              <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid currentColor" }}>Email</th>
              <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid currentColor" }}>Role</th>
              <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid currentColor" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ padding: "1rem", textAlign: "center" }}>
                  No registered accounts yet.
                </td>
              </tr>
            ) : (
              users.map((user) => {
                const status = user.status || "Active";
                return (
                  <tr key={user.email}>
                    <td style={{ padding: "0.75rem", borderBottom: "1px solid rgba(128,128,128,0.25)" }}>
                      {user.name || "N/A"}
                    </td>
                    <td style={{ padding: "0.75rem", borderBottom: "1px solid rgba(128,128,128,0.25)" }}>
                      {user.email}
                    </td>
                    <td style={{ padding: "0.75rem", borderBottom: "1px solid rgba(128,128,128,0.25)" }}>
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
                            {role}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td style={{ padding: "0.75rem", borderBottom: "1px solid rgba(128,128,128,0.25)" }}>
                      <button
                        type="button"
                        disabled={user.role === "admin"}
                        onClick={() => handleStatusToggle(user)}
                        aria-label={`Toggle status for ${user.email}`}
                      >
                        {status}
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
