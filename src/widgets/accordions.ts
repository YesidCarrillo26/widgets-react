import { registerWidgets } from "../data/registry";

registerWidgets("Data Display", "📊", [
  {
    id: "accordions",
    name: "Accordion",
    description: "Collapsible content panels for FAQs, settings, and grouped info",
    category: "Data Display",
    variants: [
      {
        name: "Single",
        code: `function Accordion() {
  const [open, setOpen] = React.useState(0);
  const items = [
    { q: "What is React?", a: "A JavaScript library for building user interfaces, maintained by Meta." },
    { q: "What is Tailwind?", a: "A utility-first CSS framework that lets you style directly in markup." },
    { q: "What is TypeScript?", a: "A typed superset of JavaScript that compiles to plain JavaScript." },
  ];
  return (
    <div className="max-w-md divide-y divide-gray-700 border border-gray-700 rounded-lg overflow-hidden">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-200 hover:bg-gray-800/50"
          >
            {item.q}
            <span className={\`transition-transform \${open === i ? "rotate-180" : ""}\`}>▾</span>
          </button>
          {open === i && (
            <div className="px-4 pb-3 text-sm text-gray-400">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
render(<Accordion/>)`,
      },
      {
        name: "Multiple Open",
        code: `function MultiAccordion() {
  const [openSet, setOpenSet] = React.useState(new Set([0]));
  function toggle(i) {
    setOpenSet(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }
  const items = [
    { title: "Getting Started", content: "Install dependencies and create your first component." },
    { title: "Configuration", content: "Set up Tailwind, TypeScript, and build tools." },
    { title: "Deployment", content: "Build for production and deploy to your hosting platform." },
  ];
  return (
    <div className="max-w-md space-y-2">
      {items.map((item, i) => (
        <div key={i} className="border border-gray-700 rounded-lg overflow-hidden">
          <button onClick={() => toggle(i)}
            className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-200 hover:bg-gray-800/50">
            {item.title}
            <span className={\`transition-transform \${openSet.has(i) ? "rotate-180" : ""}\`}>▾</span>
          </button>
          {openSet.has(i) && (
            <div className="px-4 pb-3 text-sm text-gray-400">{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
}
render(<MultiAccordion/>)`,
      },
    ],
  },
]);
