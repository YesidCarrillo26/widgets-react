import { registerWidgets } from "../data/registry";

registerWidgets("Navigation", "🧭", [
  {
    id: "sidebar-widget",
    name: "Sidebar",
    description: "Vertical navigation sidebars with icons, groups, and collapse",
    category: "Navigation",
    variants: [
      {
        name: "With Icons",
        code: `function SidebarDemo() {
  const [active, setActive] = React.useState("dashboard");
  const items = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "projects", label: "Projects", icon: "📁" },
    { id: "team", label: "Team", icon: "👥" },
    { id: "messages", label: "Messages", icon: "💬" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];
  return (
    <div className="w-56 bg-gray-800 rounded-xl border border-gray-700 p-3">
      <div className="px-2 py-3 mb-2">
        <span className="font-bold text-gray-100">Workspace</span>
      </div>
      <nav className="space-y-1">
        {items.map((item) => (
          <button key={item.id} onClick={() => setActive(item.id)}
            className={\`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors \${
              active === item.id ? "bg-blue-600/20 text-blue-400" : "text-gray-400 hover:bg-gray-700 hover:text-gray-200"
            }\`}>
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
render(<SidebarDemo/>)`,
      },
      {
        name: "Collapsible Groups",
        code: `function GroupSidebar() {
  const [openGroups, setOpenGroups] = React.useState({ main: true, settings: false });
  function toggle(g) { setOpenGroups(prev => ({ ...prev, [g]: !prev[g] })); }
  const groups = [
    { key: "main", label: "Main", items: ["Dashboard", "Analytics", "Reports"] },
    { key: "settings", label: "Settings", items: ["Profile", "Billing", "Integrations"] },
  ];
  return (
    <div className="w-56 bg-gray-800 rounded-xl border border-gray-700 p-3">
      {groups.map((g) => (
        <div key={g.key} className="mb-2">
          <button onClick={() => toggle(g.key)} className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold text-gray-500 uppercase">
            {g.label}
            <span>{openGroups[g.key] ? "▾" : "▸"}</span>
          </button>
          {openGroups[g.key] && (
            <div className="space-y-0.5 mt-1">
              {g.items.map(item => (
                <button key={item} className="w-full text-left px-3 py-1.5 text-sm text-gray-400 hover:text-gray-200 hover:bg-gray-700 rounded-lg transition-colors">
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
render(<GroupSidebar/>)`,
      },
    ],
  },
]);
