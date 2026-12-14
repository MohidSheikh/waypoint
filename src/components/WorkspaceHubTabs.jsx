import React from 'react';
import { NavLink } from 'react-router-dom';

export default function WorkspaceHubTabs({ tabs }) {
  return (
    <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-wp-border bg-white p-1.5 shadow-sm">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                isActive
                  ? 'bg-wp-blue text-white shadow-sm'
                  : 'text-wp-navy-muted hover:bg-wp-cream hover:text-wp-navy'
              }`
            }
          >
            {Icon && <Icon className="h-3.5 w-3.5" />}
            <span>{tab.label}</span>
          </NavLink>
        );
      })}
    </div>
  );
}
