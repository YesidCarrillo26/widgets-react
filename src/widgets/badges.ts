import { registerWidgets } from "../data/registry";

registerWidgets("Data Display", "📊", [
  {
    id: "badges",
    name: "Badge",
    description: "Status badges, labels, and tags with colors and icons",
    category: "Data Display",
    variants: [
      {
        name: "Colors",
        code: `<div className="flex flex-wrap gap-2">
  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-500/20 text-blue-400">Blue</span>
  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-green-500/20 text-green-400">Green</span>
  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-red-500/20 text-red-400">Red</span>
  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-yellow-500/20 text-yellow-400">Yellow</span>
  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-purple-500/20 text-purple-400">Purple</span>
  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-cyan-500/20 text-cyan-400">Cyan</span>
  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-500/20 text-gray-400">Gray</span>
</div>`,
      },
      {
        name: "With Dot",
        code: `<div className="flex flex-wrap gap-3">
  <span className="flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full bg-green-500/20 text-green-400">
    <span className="w-1.5 h-1.5 rounded-full bg-green-400"/>Active
  </span>
  <span className="flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full bg-yellow-500/20 text-yellow-400">
    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"/>Pending
  </span>
  <span className="flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full bg-red-500/20 text-red-400">
    <span className="w-1.5 h-1.5 rounded-full bg-red-400"/>Error
  </span>
  <span className="flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-500/20 text-gray-400">
    <span className="w-1.5 h-1.5 rounded-full bg-gray-400"/>Offline
  </span>
</div>`,
      },
      {
        name: "Removable",
        code: `function RemovableBadges() {
  const [tags, setTags] = React.useState(["React", "TypeScript", "Tailwind", "Vite"]);
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-500/20 text-blue-400">
          {tag}
          <button onClick={() => setTags(tags.filter(t => t !== tag))} className="hover:text-blue-200 ml-0.5">×</button>
        </span>
      ))}
      {tags.length === 0 && <span className="text-xs text-gray-500">All removed — refresh to reset</span>}
    </div>
  );
}
render(<RemovableBadges/>)`,
      },
    ],
  },
]);
