import { registerWidgets } from "../data/registry";

registerWidgets("Core Inputs", "⌨", [
  {
    id: "toggles",
    name: "Toggle",
    description: "Toggle switches with labels, sizes, and colors",
    category: "Core Inputs",
    variants: [
      {
        name: "Basic",
        code: `function Toggle() {
  const [on, setOn] = React.useState(false);
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-3 cursor-pointer">
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={\`relative w-11 h-6 rounded-full transition-colors \${on ? "bg-blue-600" : "bg-gray-600"}\`}
        >
          <span className={\`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform \${on ? "translate-x-5" : ""}\`}/>
        </button>
        <span className="text-gray-200">Dark mode</span>
      </label>
    </div>
  );
}
render(<Toggle/>)`,
      },
      {
        name: "With Description",
        code: `function ToggleGroup() {
  const [notifications, setNotifications] = React.useState(true);
  const [marketing, setMarketing] = React.useState(false);
  const items = [
    { label: "Notifications", desc: "Receive push notifications", state: notifications, set: setNotifications },
    { label: "Marketing", desc: "Receive marketing emails", state: marketing, set: setMarketing },
  ];
  return (
    <div className="space-y-4 max-w-sm">
      {items.map((item) => (
        <div key={item.label} className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-200">{item.label}</p>
            <p className="text-xs text-gray-500">{item.desc}</p>
          </div>
          <button
            role="switch"
            aria-checked={item.state}
            onClick={() => item.set(!item.state)}
            className={\`relative shrink-0 w-11 h-6 rounded-full transition-colors \${item.state ? "bg-blue-600" : "bg-gray-600"}\`}
          >
            <span className={\`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform \${item.state ? "translate-x-5" : ""}\`}/>
          </button>
        </div>
      ))}
    </div>
  );
}
render(<ToggleGroup/>)`,
      },
      {
        name: "Colors & Sizes",
        code: `function ColorToggles() {
  const [states, setStates] = React.useState({ a: true, b: true, c: false });
  const toggle = (k) => setStates(prev => ({ ...prev, [k]: !prev[k] }));
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-3">
        <button onClick={() => toggle("a")} className={\`relative w-9 h-5 rounded-full transition-colors \${states.a ? "bg-green-500" : "bg-gray-600"}\`}>
          <span className={\`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform \${states.a ? "translate-x-4" : ""}\`}/>
        </button>
        <span className="text-sm text-gray-300">Small green</span>
      </label>
      <label className="flex items-center gap-3">
        <button onClick={() => toggle("b")} className={\`relative w-11 h-6 rounded-full transition-colors \${states.b ? "bg-blue-600" : "bg-gray-600"}\`}>
          <span className={\`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform \${states.b ? "translate-x-5" : ""}\`}/>
        </button>
        <span className="text-sm text-gray-300">Medium blue</span>
      </label>
      <label className="flex items-center gap-3">
        <button onClick={() => toggle("c")} className={\`relative w-14 h-7 rounded-full transition-colors \${states.c ? "bg-purple-600" : "bg-gray-600"}\`}>
          <span className={\`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform \${states.c ? "translate-x-7" : ""}\`}/>
        </button>
        <span className="text-sm text-gray-300">Large purple</span>
      </label>
    </div>
  );
}
render(<ColorToggles/>)`,
      },
    ],
  },
]);
