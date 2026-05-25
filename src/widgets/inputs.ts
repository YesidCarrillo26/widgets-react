import { registerWidgets } from "../data/registry";

registerWidgets("Core Inputs", "⌨", [
  {
    id: "inputs",
    name: "Input",
    description: "Text inputs with labels, placeholders, validation states, and icons",
    category: "Core Inputs",
    variants: [
      {
        name: "Basic",
        code: `<div className="space-y-4 max-w-sm">
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
    <input
      type="email"
      placeholder="you@example.com"
      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
    />
  </div>
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
    <input
      type="password"
      placeholder="••••••••"
      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
    />
  </div>
</div>`,
      },
      {
        name: "With Error",
        code: `<div className="max-w-sm">
  <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
  <input
    type="email"
    defaultValue="invalid-email"
    className="w-full px-3 py-2 bg-gray-800 border border-red-500 rounded-lg text-gray-200 focus:outline-none focus:ring-1 focus:ring-red-500"
  />
  <p className="mt-1 text-sm text-red-400">Please enter a valid email address</p>
</div>`,
      },
      {
        name: "With Icon",
        code: `<div className="max-w-sm space-y-3">
  <div className="relative">
    <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
      <path d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"/>
    </svg>
    <input
      type="text"
      placeholder="Search..."
      className="w-full pl-10 pr-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
    />
  </div>
</div>`,
      },
      {
        name: "Sizes",
        code: `<div className="max-w-sm space-y-3">
  <input placeholder="Small" className="w-full px-2 py-1 text-sm bg-gray-800 border border-gray-600 rounded text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500"/>
  <input placeholder="Default" className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500"/>
  <input placeholder="Large" className="w-full px-4 py-3 text-lg bg-gray-800 border border-gray-600 rounded-xl text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500"/>
</div>`,
      },
    ],
  },
]);
