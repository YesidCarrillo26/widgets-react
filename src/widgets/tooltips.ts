import { registerWidgets } from "../data/registry";

registerWidgets("Data Display", "📊", [
  {
    id: "tooltips",
    name: "Tooltip",
    description: "Hover/click tooltips with positions and custom content",
    category: "Data Display",
    variants: [
      {
        name: "Positions",
        code: `function Tooltip({ text, position, children }) {
  const [show, setShow] = React.useState(false);
  const positions = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };
  return (
    <span className="relative inline-block" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <span className={\`absolute z-10 px-2 py-1 text-xs bg-gray-700 text-gray-200 rounded whitespace-nowrap \${positions[position]}\`}>
          {text}
        </span>
      )}
    </span>
  );
}
render(
  <div className="flex gap-6 items-center py-8 justify-center">
    <Tooltip text="Tooltip on top" position="top"><button className="px-3 py-1.5 bg-gray-700 text-gray-200 rounded-lg text-sm">Top</button></Tooltip>
    <Tooltip text="Tooltip on bottom" position="bottom"><button className="px-3 py-1.5 bg-gray-700 text-gray-200 rounded-lg text-sm">Bottom</button></Tooltip>
    <Tooltip text="Tooltip on left" position="left"><button className="px-3 py-1.5 bg-gray-700 text-gray-200 rounded-lg text-sm">Left</button></Tooltip>
    <Tooltip text="Tooltip on right" position="right"><button className="px-3 py-1.5 bg-gray-700 text-gray-200 rounded-lg text-sm">Right</button></Tooltip>
  </div>
)`,
      },
    ],
  },
]);
