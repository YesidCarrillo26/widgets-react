import { registerWidgets } from "../data/registry";

registerWidgets("Core Inputs", "⌨", [
  {
    id: "checkboxes",
    name: "Checkbox",
    description: "Checkboxes with labels, groups, and custom styling",
    category: "Core Inputs",
    variants: [
      {
        name: "Basic",
        code: `<div className="space-y-3">
  <label className="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-blue-500 focus:ring-offset-0 accent-blue-500"/>
    <span className="text-gray-200">Accept terms and conditions</span>
  </label>
  <label className="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-gray-800 accent-blue-500"/>
    <span className="text-gray-200">Subscribe to newsletter</span>
  </label>
  <label className="flex items-center gap-3 cursor-pointer opacity-50">
    <input type="checkbox" disabled className="w-4 h-4 rounded border-gray-600 bg-gray-800"/>
    <span className="text-gray-400">Disabled option</span>
  </label>
</div>`,
      },
      {
        name: "Group",
        code: `<fieldset>
  <legend className="text-sm font-medium text-gray-300 mb-2">Notification preferences</legend>
  <div className="space-y-2 pl-1">
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-blue-500"/>
      <div>
        <span className="text-gray-200 text-sm">Email notifications</span>
        <p className="text-xs text-gray-500">Receive updates via email</p>
      </div>
    </label>
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-blue-500"/>
      <div>
        <span className="text-gray-200 text-sm">Push notifications</span>
        <p className="text-xs text-gray-500">Get alerts on your device</p>
      </div>
    </label>
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" className="w-4 h-4 rounded accent-blue-500"/>
      <div>
        <span className="text-gray-200 text-sm">SMS notifications</span>
        <p className="text-xs text-gray-500">Receive text messages</p>
      </div>
    </label>
  </div>
</fieldset>`,
      },
      {
        name: "Card Style",
        code: `<div className="space-y-2 max-w-sm">
  {["Starter", "Pro", "Enterprise"].map((plan) => (
    <label key={plan} className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:border-blue-500 cursor-pointer transition-colors bg-gray-800/50">
      <input type="checkbox" name="plan" className="w-4 h-4 rounded accent-blue-500"/>
      <span className="text-gray-200 font-medium">{plan}</span>
    </label>
  ))}
</div>`,
      },
    ],
  },
]);
