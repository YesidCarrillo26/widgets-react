import { registerWidgets } from "../data/registry";

registerWidgets("Core Inputs", "⌨", [
  {
    id: "buttons",
    name: "Button",
    description: "Clickable buttons with variants, sizes, states, and icons",
    category: "Core Inputs",
    variants: [
      {
        name: "Primary",
        code: `<div className="flex flex-wrap gap-3">
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
    Primary
  </button>
  <button className="px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 transition-colors font-medium">
    Secondary
  </button>
  <button className="px-4 py-2 border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500/10 transition-colors font-medium">
    Outline
  </button>
  <button className="px-4 py-2 text-blue-400 hover:underline transition-colors font-medium">
    Ghost
  </button>
</div>`,
      },
      {
        name: "Sizes",
        code: `<div className="flex flex-wrap items-center gap-3">
  <button className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
    XS
  </button>
  <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
    Small
  </button>
  <button className="px-4 py-2 text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
    Medium
  </button>
  <button className="px-6 py-3 text-lg bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
    Large
  </button>
</div>`,
      },
      {
        name: "States",
        code: `<div className="flex flex-wrap gap-3">
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
    Normal
  </button>
  <button disabled className="px-4 py-2 bg-gray-600 text-gray-400 rounded-lg cursor-not-allowed opacity-50">
    Disabled
  </button>
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2">
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
    Loading...
  </button>
</div>`,
      },
      {
        name: "Icon Buttons",
        code: `<div className="flex flex-wrap gap-3">
  <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"/>
    </svg>
  </button>
  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9z" clipRule="evenodd"/>
    </svg>
    Delete
  </button>
</div>`,
      },
      {
        name: "Colors",
        code: `<div className="flex flex-wrap gap-3">
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Blue</button>
  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Green</button>
  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Red</button>
  <button className="px-4 py-2 bg-yellow-500 text-gray-900 rounded-lg hover:bg-yellow-600">Yellow</button>
  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Purple</button>
  <button className="px-4 py-2 bg-cyan-500 text-gray-900 rounded-lg hover:bg-cyan-600">Cyan</button>
</div>`,
      },
    ],
  },
]);
