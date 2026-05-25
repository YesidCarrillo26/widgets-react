import { registerWidgets } from "../data/registry";

registerWidgets("Navigation", "🧭", [
  {
    id: "breadcrumbs",
    name: "Breadcrumbs",
    description: "Path navigation showing current location in hierarchy",
    category: "Navigation",
    variants: [
      {
        name: "Slash Separator",
        code: `<nav className="flex items-center gap-1 text-sm">
  {["Home", "Products", "Electronics", "Phones"].map((item, i, arr) => (
    <span key={item} className="flex items-center gap-1">
      {i > 0 && <span className="text-gray-600">/</span>}
      {i < arr.length - 1
        ? <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">{item}</a>
        : <span className="text-gray-200 font-medium">{item}</span>
      }
    </span>
  ))}
</nav>`,
      },
      {
        name: "Chevron Separator",
        code: `<nav className="flex items-center gap-2 text-sm">
  {["Dashboard", "Projects", "React Widgets", "Settings"].map((item, i, arr) => (
    <span key={item} className="flex items-center gap-2">
      {i > 0 && <span className="text-gray-600">›</span>}
      {i < arr.length - 1
        ? <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">{item}</a>
        : <span className="text-gray-200 font-medium">{item}</span>
      }
    </span>
  ))}
</nav>`,
      },
      {
        name: "With Icons",
        code: `<nav className="flex items-center gap-2 text-sm bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
  <a href="#" className="text-gray-400 hover:text-blue-400">🏠</a>
  <span className="text-gray-600">/</span>
  <a href="#" className="text-gray-400 hover:text-blue-400">📁 Projects</a>
  <span className="text-gray-600">/</span>
  <span className="text-gray-200 font-medium">📄 Current File</span>
</nav>`,
      },
    ],
  },
]);
