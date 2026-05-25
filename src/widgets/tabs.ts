import { registerWidgets } from "../data/registry";

registerWidgets("Data Display", "📊", [
  {
    id: "tabs",
    name: "Tabs",
    description: "Tabbed interfaces for organizing content into switchable panels",
    category: "Data Display",
    variants: [
      {
        name: "Underlined",
        code: `function Tabs() {
  const [active, setActive] = React.useState("overview");
  const tabs = ["Overview", "Features", "Pricing"];
  return (
    <div>
      <div className="flex border-b border-gray-700">
        {tabs.map((tab) => {
          const id = tab.toLowerCase();
          return (
            <button key={id} onClick={() => setActive(id)}
              className={\`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px \${
                active === id
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-300"
              }\`}>
              {tab}
            </button>
          );
        })}
      </div>
      <div className="p-4 text-sm text-gray-300">
        {active === "overview" && <p>This is the overview panel. Contains general information.</p>}
        {active === "features" && <p>Feature list with detailed descriptions of each capability.</p>}
        {active === "pricing" && <p>Pricing tiers: Free, Pro ($9/mo), Enterprise (contact us).</p>}
      </div>
    </div>
  );
}
render(<Tabs/>)`,
      },
      {
        name: "Pill Style",
        code: `function PillTabs() {
  const [active, setActive] = React.useState("all");
  const tabs = ["All", "Active", "Completed", "Archived"];
  return (
    <div>
      <div className="flex gap-1 p-1 bg-gray-800 rounded-lg w-fit">
        {tabs.map((tab) => {
          const id = tab.toLowerCase();
          return (
            <button key={id} onClick={() => setActive(id)}
              className={\`px-3 py-1.5 text-xs font-medium rounded-md transition-colors \${
                active === id ? "bg-blue-600 text-white" : "text-gray-400 hover:text-gray-200"
              }\`}>
              {tab}
            </button>
          );
        })}
      </div>
      <div className="mt-3 text-sm text-gray-400">
        Showing <span className="text-gray-200 font-medium">{active}</span> items
      </div>
    </div>
  );
}
render(<PillTabs/>)`,
      },
    ],
  },
]);
