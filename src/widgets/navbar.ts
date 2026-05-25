import { registerWidgets } from "../data/registry";

registerWidgets("Navigation", "🧭", [
  {
    id: "navbar",
    name: "Navbar",
    description: "Top navigation bars with logo, links, and responsive menu",
    category: "Navigation",
    variants: [
      {
        name: "Basic",
        code: `<nav className="flex items-center justify-between px-4 py-3 bg-gray-800 rounded-lg border border-gray-700">
  <div className="flex items-center gap-2">
    <span className="text-xl">⚡</span>
    <span className="font-bold text-gray-100">AppName</span>
  </div>
  <div className="flex items-center gap-4">
    {["Home", "About", "Blog", "Contact"].map((link) => (
      <a key={link} href="#" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">{link}</a>
    ))}
  </div>
  <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Sign In</button>
</nav>`,
      },
      {
        name: "With Dropdown",
        code: `function NavDropdown() {
  const [open, setOpen] = React.useState(false);
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-gray-800 rounded-lg border border-gray-700">
      <span className="font-bold text-gray-100">Logo</span>
      <div className="flex items-center gap-4">
        <a href="#" className="text-sm text-gray-400 hover:text-gray-200">Home</a>
        <div className="relative">
          <button onClick={() => setOpen(!open)} className="text-sm text-gray-400 hover:text-gray-200 flex items-center gap-1">
            Products <span className="text-xs">▾</span>
          </button>
          {open && (
            <div className="absolute top-full right-0 mt-1 w-40 bg-gray-800 border border-gray-700 rounded-lg shadow-xl py-1 z-10">
              {["Analytics", "Commerce", "Hosting"].map(item => (
                <a key={item} href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-gray-700">{item}</a>
              ))}
            </div>
          )}
        </div>
        <a href="#" className="text-sm text-gray-400 hover:text-gray-200">Pricing</a>
      </div>
    </nav>
  );
}
render(<NavDropdown/>)`,
      },
    ],
  },
]);
