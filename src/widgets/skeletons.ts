import { registerWidgets } from "../data/registry";

registerWidgets("Feedback", "💬", [
  {
    id: "skeletons",
    name: "Skeleton",
    description: "Loading placeholder skeletons for content areas",
    category: "Feedback",
    variants: [
      {
        name: "Text & Card",
        code: `<div className="space-y-6 max-w-sm">
  {/* Text skeleton */}
  <div className="space-y-2">
    <div className="h-4 bg-gray-700 rounded animate-pulse w-3/4"/>
    <div className="h-4 bg-gray-700 rounded animate-pulse w-full"/>
    <div className="h-4 bg-gray-700 rounded animate-pulse w-5/6"/>
    <div className="h-4 bg-gray-700 rounded animate-pulse w-2/3"/>
  </div>

  {/* Card skeleton */}
  <div className="p-4 border border-gray-700 rounded-xl">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-700 rounded-full animate-pulse"/>
      <div className="flex-1 space-y-2">
        <div className="h-3 bg-gray-700 rounded animate-pulse w-1/2"/>
        <div className="h-3 bg-gray-700 rounded animate-pulse w-1/3"/>
      </div>
    </div>
    <div className="mt-3 h-32 bg-gray-700 rounded-lg animate-pulse"/>
    <div className="mt-3 space-y-2">
      <div className="h-3 bg-gray-700 rounded animate-pulse"/>
      <div className="h-3 bg-gray-700 rounded animate-pulse w-4/5"/>
    </div>
  </div>

  {/* List skeleton */}
  <div className="space-y-3">
    {[1, 2, 3].map(i => (
      <div key={i} className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gray-700 rounded animate-pulse"/>
        <div className="flex-1 space-y-1.5">
          <div className="h-3 bg-gray-700 rounded animate-pulse w-2/3"/>
          <div className="h-2 bg-gray-700 rounded animate-pulse w-1/2"/>
        </div>
      </div>
    ))}
  </div>
</div>`,
      },
    ],
  },
]);
