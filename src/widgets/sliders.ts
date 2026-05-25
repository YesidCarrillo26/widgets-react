import { registerWidgets } from "../data/registry";

registerWidgets("Advanced", "🔧", [
  {
    id: "sliders",
    name: "Slider / Range",
    description: "Range inputs with labels, values, and custom styling",
    category: "Advanced",
    variants: [
      {
        name: "Basic",
        code: `function Slider() {
  const [val, setVal] = React.useState(50);
  return (
    <div className="max-w-sm">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-300">Volume</span>
        <span className="text-gray-500">{val}%</span>
      </div>
      <input type="range" min="0" max="100" value={val} onChange={e => setVal(+e.target.value)}
        className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-500"/>
    </div>
  );
}
render(<Slider/>)`,
      },
      {
        name: "With Steps",
        code: `function StepSlider() {
  const [val, setVal] = React.useState(3);
  const labels = ["XS", "S", "M", "L", "XL"];
  return (
    <div className="max-w-sm">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-300">Size</span>
        <span className="font-medium text-blue-400">{labels[val]}</span>
      </div>
      <input type="range" min="0" max="4" step="1" value={val} onChange={e => setVal(+e.target.value)}
        className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-500"/>
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        {labels.map(l => <span key={l}>{l}</span>)}
      </div>
    </div>
  );
}
render(<StepSlider/>)`,
      },
      {
        name: "Dual Range",
        code: `function DualRange() {
  const [min, setMin] = React.useState(20);
  const [max, setMax] = React.useState(80);
  return (
    <div className="max-w-sm">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-300">Price Range</span>
        <span className="text-gray-500">\${min} — \${max}</span>
      </div>
      <div className="space-y-2">
        <div>
          <label className="text-xs text-gray-500">Min</label>
          <input type="range" min="0" max="100" value={min} onChange={e => setMin(Math.min(+e.target.value, max - 5))}
            className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-500"/>
        </div>
        <div>
          <label className="text-xs text-gray-500">Max</label>
          <input type="range" min="0" max="100" value={max} onChange={e => setMax(Math.max(+e.target.value, min + 5))}
            className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-500"/>
        </div>
      </div>
    </div>
  );
}
render(<DualRange/>)`,
      },
    ],
  },
]);
