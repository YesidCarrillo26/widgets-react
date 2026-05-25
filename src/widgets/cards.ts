import { registerWidgets } from "../data/registry";

registerWidgets("Data Display", "📊", [
  {
    id: "cards",
    name: "Card",
    description: "Content cards with images, actions, and layouts",
    category: "Data Display",
    variants: [
      {
        name: "Basic",
        code: `<div className="max-w-sm p-6 bg-gray-800 rounded-xl border border-gray-700">
  <h3 className="text-lg font-semibold text-gray-100">Card Title</h3>
  <p className="mt-2 text-sm text-gray-400">
    This is a basic card component. You can put any content here — text, images, buttons, or other components.
  </p>
  <div className="mt-4 flex gap-2">
    <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Action</button>
    <button className="px-3 py-1.5 text-sm text-gray-400 hover:text-gray-200">Cancel</button>
  </div>
</div>`,
      },
      {
        name: "With Image",
        code: `<div className="max-w-sm bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
  <div className="h-40 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
    <span className="text-4xl">🖼️</span>
  </div>
  <div className="p-5">
    <h3 className="text-lg font-semibold text-gray-100">Image Card</h3>
    <p className="mt-1 text-sm text-gray-400">Card with an image header and content below.</p>
    <button className="mt-3 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full">
      View Details
    </button>
  </div>
</div>`,
      },
      {
        name: "Horizontal",
        code: `<div className="flex bg-gray-800 rounded-xl border border-gray-700 overflow-hidden max-w-lg">
  <div className="w-32 bg-gradient-to-b from-cyan-500 to-blue-600 flex items-center justify-center shrink-0">
    <span className="text-3xl">📦</span>
  </div>
  <div className="p-4">
    <h3 className="font-semibold text-gray-100">Horizontal Card</h3>
    <p className="mt-1 text-sm text-gray-400">Content beside an image/icon area. Great for list items.</p>
    <a href="#" className="text-sm text-blue-400 hover:underline mt-2 inline-block">Learn more →</a>
  </div>
</div>`,
      },
      {
        name: "Stats",
        code: `<div className="grid grid-cols-3 gap-3">
  {[
    { label: "Users", value: "12.4k", change: "+12%", up: true },
    { label: "Revenue", value: "$45.2k", change: "+8%", up: true },
    { label: "Bounce", value: "24.3%", change: "-3%", up: false },
  ].map((s) => (
    <div key={s.label} className="p-4 bg-gray-800 rounded-xl border border-gray-700">
      <p className="text-xs text-gray-500 uppercase">{s.label}</p>
      <p className="text-2xl font-bold text-gray-100 mt-1">{s.value}</p>
      <p className={\`text-xs mt-1 \${s.up ? "text-green-400" : "text-red-400"}\`}>{s.change}</p>
    </div>
  ))}
</div>`,
      },
    ],
  },
]);
