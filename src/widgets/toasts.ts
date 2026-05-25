import { registerWidgets } from "../data/registry";

registerWidgets("Feedback", "💬", [
  {
    id: "toasts",
    name: "Toast",
    description: "Temporary notification messages with auto-dismiss",
    category: "Feedback",
    variants: [
      {
        name: "Types",
        code: `function Toasts() {
  const [toasts, setToasts] = React.useState([]);
  const id = React.useRef(0);
  function add(type) {
    const msgs = { success: "Action completed!", error: "Something went wrong.", info: "New update available.", warning: "Disk space low." };
    const t = { id: ++id.current, type, msg: msgs[type] };
    setToasts(prev => [...prev, t]);
    setTimeout(() => setToasts(prev => prev.filter(x => x.id !== t.id)), 3000);
  }
  const colors = { success: "border-green-500 bg-green-500/10", error: "border-red-500 bg-red-500/10", info: "border-blue-500 bg-blue-500/10", warning: "border-yellow-500 bg-yellow-500/10" };
  const icons = { success: "✓", error: "✕", info: "ℹ", warning: "⚠" };
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => add("success")} className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg">Success</button>
        <button onClick={() => add("error")} className="px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg">Error</button>
        <button onClick={() => add("info")} className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg">Info</button>
        <button onClick={() => add("warning")} className="px-3 py-1.5 text-sm bg-yellow-600 text-white rounded-lg">Warning</button>
      </div>
      <div className="mt-4 space-y-2">
        {toasts.map((t) => (
          <div key={t.id} className={\`flex items-center gap-2 px-4 py-2 rounded-lg border-l-4 \${colors[t.type]}\`}>
            <span>{icons[t.type]}</span>
            <span className="text-sm text-gray-200">{t.msg}</span>
            <button onClick={() => setToasts(prev => prev.filter(x => x.id !== t.id))} className="ml-auto text-gray-500 hover:text-gray-300">×</button>
          </div>
        ))}
      </div>
    </div>
  );
}
render(<Toasts/>)`,
      },
    ],
  },
]);
