import { registerWidgets } from "../data/registry";

registerWidgets("Data Display", "📊", [
  {
    id: "progress",
    name: "Progress Bar",
    description: "Progress indicators — linear bars, circular, and animated",
    category: "Data Display",
    variants: [
      {
        name: "Linear",
        code: `<div className="space-y-4 max-w-md">
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-300">Upload</span>
      <span className="text-gray-500">75%</span>
    </div>
    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
      <div className="h-full bg-blue-500 rounded-full" style={{width: "75%"}}/>
    </div>
  </div>
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-300">Processing</span>
      <span className="text-gray-500">45%</span>
    </div>
    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
      <div className="h-full bg-green-500 rounded-full" style={{width: "45%"}}/>
    </div>
  </div>
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-300">Storage</span>
      <span className="text-gray-500">92%</span>
    </div>
    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
      <div className="h-full bg-red-500 rounded-full" style={{width: "92%"}}/>
    </div>
  </div>
</div>`,
      },
      {
        name: "Animated",
        code: `function AnimatedProgress() {
  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => {
      setValue(v => v >= 100 ? 0 : v + 2);
    }, 100);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="max-w-md">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">Downloading...</span>
        <span className="text-gray-500">{value}%</span>
      </div>
      <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full bg-blue-500 rounded-full transition-all duration-100" style={{width: value + "%"}}/>
      </div>
    </div>
  );
}
render(<AnimatedProgress/>)`,
      },
      {
        name: "Sizes",
        code: `<div className="space-y-3 max-w-md">
  <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
    <div className="h-full bg-cyan-500 rounded-full" style={{width: "60%"}}/>
  </div>
  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
    <div className="h-full bg-cyan-500 rounded-full" style={{width: "60%"}}/>
  </div>
  <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
    <div className="h-full bg-cyan-500 rounded-full" style={{width: "60%"}}/>
  </div>
  <div className="w-full h-5 bg-gray-700 rounded-full overflow-hidden relative">
    <div className="h-full bg-cyan-500 rounded-full" style={{width: "60%"}}/>
    <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">60%</span>
  </div>
</div>`,
      },
    ],
  },
]);
