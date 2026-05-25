import { registerWidgets } from "../data/registry";

registerWidgets("Feedback", "💬", [
  {
    id: "alerts",
    name: "Alert",
    description: "Static alert banners for info, warnings, errors, and success",
    category: "Feedback",
    variants: [
      {
        name: "Types",
        code: `<div className="space-y-3 max-w-md">
  <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
    <span className="text-blue-400 mt-0.5">ℹ</span>
    <div>
      <p className="text-sm font-medium text-blue-400">Info</p>
      <p className="text-xs text-gray-400 mt-0.5">A new software update is available for download.</p>
    </div>
  </div>
  <div className="flex items-start gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/30">
    <span className="text-green-400 mt-0.5">✓</span>
    <div>
      <p className="text-sm font-medium text-green-400">Success</p>
      <p className="text-xs text-gray-400 mt-0.5">Your changes have been saved successfully.</p>
    </div>
  </div>
  <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
    <span className="text-yellow-400 mt-0.5">⚠</span>
    <div>
      <p className="text-sm font-medium text-yellow-400">Warning</p>
      <p className="text-xs text-gray-400 mt-0.5">Your trial expires in 3 days.</p>
    </div>
  </div>
  <div className="flex items-start gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
    <span className="text-red-400 mt-0.5">✕</span>
    <div>
      <p className="text-sm font-medium text-red-400">Error</p>
      <p className="text-xs text-gray-400 mt-0.5">Failed to process payment. Please try again.</p>
    </div>
  </div>
</div>`,
      },
      {
        name: "Dismissible",
        code: `function DismissibleAlerts() {
  const [visible, setVisible] = React.useState({ info: true, warn: true });
  return (
    <div className="space-y-3 max-w-md">
      {visible.info && (
        <div className="flex items-center justify-between p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
          <div className="flex items-center gap-2">
            <span className="text-blue-400">ℹ</span>
            <span className="text-sm text-gray-300">New features are available.</span>
          </div>
          <button onClick={() => setVisible(v => ({...v, info: false}))} className="text-gray-500 hover:text-gray-300">×</button>
        </div>
      )}
      {visible.warn && (
        <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <div className="flex items-center gap-2">
            <span className="text-yellow-400">⚠</span>
            <span className="text-sm text-gray-300">Disk usage above 80%.</span>
          </div>
          <button onClick={() => setVisible(v => ({...v, warn: false}))} className="text-gray-500 hover:text-gray-300">×</button>
        </div>
      )}
      {!visible.info && !visible.warn && <p className="text-sm text-gray-500">All dismissed — refresh to reset</p>}
    </div>
  );
}
render(<DismissibleAlerts/>)`,
      },
    ],
  },
]);
