import { registerWidgets } from "../data/registry";

registerWidgets("Feedback", "💬", [
  {
    id: "spinners",
    name: "Spinner",
    description: "Loading spinners and indicators with different styles",
    category: "Feedback",
    variants: [
      {
        name: "Styles",
        code: `<div className="flex items-center gap-8">
  {/* Circular */}
  <div className="flex flex-col items-center gap-2">
    <svg className="animate-spin h-8 w-8 text-blue-500" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
    <span className="text-xs text-gray-500">Circular</span>
  </div>

  {/* Dots */}
  <div className="flex flex-col items-center gap-2">
    <div className="flex gap-1">
      {[0, 1, 2].map(i => (
        <div key={i} className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: i * 0.15 + "s"}}/>
      ))}
    </div>
    <span className="text-xs text-gray-500">Dots</span>
  </div>

  {/* Pulse */}
  <div className="flex flex-col items-center gap-2">
    <div className="w-8 h-8 bg-blue-500/50 rounded-full animate-ping"/>
    <span className="text-xs text-gray-500">Pulse</span>
  </div>

  {/* Bar */}
  <div className="flex flex-col items-center gap-2">
    <div className="flex gap-1">
      {[0, 1, 2, 3].map(i => (
        <div key={i} className="w-1 bg-blue-500 rounded animate-pulse" style={{height: 12 + i * 6, animationDelay: i * 0.1 + "s"}}/>
      ))}
    </div>
    <span className="text-xs text-gray-500">Bars</span>
  </div>
</div>`,
      },
      {
        name: "With Text",
        code: `<div className="space-y-4">
  <div className="flex items-center gap-3 p-4 bg-gray-800 rounded-lg">
    <svg className="animate-spin h-5 w-5 text-blue-500" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
    <span className="text-sm text-gray-300">Loading data...</span>
  </div>
  <button disabled className="flex items-center gap-2 px-4 py-2 bg-blue-600/50 text-white rounded-lg cursor-not-allowed">
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
    Saving...
  </button>
</div>`,
      },
    ],
  },
]);
