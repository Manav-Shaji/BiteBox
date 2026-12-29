import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink } from "react-router-dom";

function DashboardSidebar({ links, label, id }) {
  const [isExpanded, setIsExpanded] = useState(() =>
    window.matchMedia("(min-width: 992px)").matches,
  );

  return (
    <aside className={`dashboard-sidebar ${isExpanded ? "expanded" : "collapsed"}`}>
      <button
        className="dashboard-sidebar-toggle"
        type="button"
        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        aria-expanded={isExpanded}
        aria-controls={id}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        {isExpanded ? <ChevronLeft size={20} aria-hidden="true" /> : <ChevronRight size={20} aria-hidden="true" />}
      </button>
      <nav id={id} className="dashboard-nav" aria-label={label}>
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} aria-label={label} title={label}>
            <Icon size={20} aria-hidden="true" />
            {isExpanded && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default DashboardSidebar;
