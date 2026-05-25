import { registerWidgets } from "../data/registry";

registerWidgets("Core Inputs", "⌨", [
  {
    id: "radios",
    name: "Radio",
    description: "Radio button groups with different layouts and styles",
    category: "Core Inputs",
    variants: [
      {
        name: "Basic",
        code: `<fieldset>
  <legend className="text-sm font-medium text-gray-300 mb-2">Select plan</legend>
  <div className="space-y-2">
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="radio" name="plan" defaultChecked className="w-4 h-4 accent-blue-500"/>
      <span className="text-gray-200">Free</span>
    </label>
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="radio" name="plan" className="w-4 h-4 accent-blue-500"/>
      <span className="text-gray-200">Pro - $9/mo</span>
    </label>
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="radio" name="plan" className="w-4 h-4 accent-blue-500"/>
      <span className="text-gray-200">Enterprise - $29/mo</span>
    </label>
  </div>
</fieldset>`,
      },
      {
        name: "Horizontal",
        code: `<fieldset>
  <legend className="text-sm font-medium text-gray-300 mb-2">Size</legend>
  <div className="flex gap-4">
    {["XS", "S", "M", "L", "XL"].map((size) => (
      <label key={size} className="flex items-center gap-1.5 cursor-pointer">
        <input type="radio" name="size" className="w-3.5 h-3.5 accent-blue-500"/>
        <span className="text-sm text-gray-200">{size}</span>
      </label>
    ))}
  </div>
</fieldset>`,
      },
      {
        name: "Card Style",
        code: `<fieldset>
  <legend className="text-sm font-medium text-gray-300 mb-3">Deployment region</legend>
  <div className="grid grid-cols-2 gap-2">
    {[
      { name: "US East", flag: "🇺🇸", desc: "Virginia" },
      { name: "EU West", flag: "🇪🇺", desc: "Ireland" },
      { name: "Asia", flag: "🇸🇬", desc: "Singapore" },
      { name: "SA East", flag: "🇧🇷", desc: "São Paulo" },
    ].map((r) => (
      <label key={r.name} className="flex items-start gap-3 p-3 rounded-lg border border-gray-700 hover:border-blue-500 cursor-pointer transition-colors bg-gray-800/50">
        <input type="radio" name="region" className="mt-1 w-4 h-4 accent-blue-500"/>
        <div>
          <div className="flex items-center gap-1.5">
            <span>{r.flag}</span>
            <span className="text-sm font-medium text-gray-200">{r.name}</span>
          </div>
          <span className="text-xs text-gray-500">{r.desc}</span>
        </div>
      </label>
    ))}
  </div>
</fieldset>`,
      },
    ],
  },
]);
