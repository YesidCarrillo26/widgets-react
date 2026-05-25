import { registerWidgets } from "../data/registry";

registerWidgets("Core Inputs", "⌨", [
  {
    id: "selects",
    name: "Select",
    description: "Dropdown selects with styling, groups, and custom appearance",
    category: "Core Inputs",
    variants: [
      {
        name: "Basic",
        code: `<div className="max-w-sm">
  <label className="block text-sm font-medium text-gray-300 mb-1">Country</label>
  <select className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer">
    <option value="">Select a country...</option>
    <option>United States</option>
    <option>Canada</option>
    <option>Mexico</option>
    <option>Brazil</option>
  </select>
</div>`,
      },
      {
        name: "Grouped",
        code: `<div className="max-w-sm">
  <label className="block text-sm font-medium text-gray-300 mb-1">Framework</label>
  <select className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500 appearance-none">
    <optgroup label="Frontend">
      <option>React</option>
      <option>Vue</option>
      <option>Angular</option>
      <option>Svelte</option>
    </optgroup>
    <optgroup label="Backend">
      <option>Express</option>
      <option>Django</option>
      <option>Rails</option>
      <option>Spring</option>
    </optgroup>
  </select>
</div>`,
      },
      {
        name: "Multiple",
        code: `<div className="max-w-sm">
  <label className="block text-sm font-medium text-gray-300 mb-1">Skills (hold Ctrl to select multiple)</label>
  <select multiple className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500 h-32">
    <option>JavaScript</option>
    <option>TypeScript</option>
    <option>Python</option>
    <option>Rust</option>
    <option>Go</option>
  </select>
</div>`,
      },
    ],
  },
]);
