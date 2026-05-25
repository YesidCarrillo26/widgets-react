import { registerWidgets } from "../data/registry";

registerWidgets("Data Display", "📊", [
  {
    id: "tables",
    name: "Table",
    description: "Data tables with striping, hover, and sortable headers",
    category: "Data Display",
    variants: [
      {
        name: "Basic",
        code: `<div className="overflow-x-auto rounded-lg border border-gray-700">
  <table className="w-full text-sm text-left">
    <thead className="bg-gray-800 text-gray-300 uppercase text-xs">
      <tr>
        <th className="px-4 py-3">Name</th>
        <th className="px-4 py-3">Role</th>
        <th className="px-4 py-3">Status</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-700">
      {[
        { name: "Alice", role: "Engineer", status: "Active" },
        { name: "Bob", role: "Designer", status: "Away" },
        { name: "Carol", role: "PM", status: "Active" },
      ].map((row) => (
        <tr key={row.name} className="hover:bg-gray-800/50">
          <td className="px-4 py-3 text-gray-200 font-medium">{row.name}</td>
          <td className="px-4 py-3 text-gray-400">{row.role}</td>
          <td className="px-4 py-3">
            <span className={\`px-2 py-0.5 text-xs rounded-full \${
              row.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
            }\`}>{row.status}</span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>`,
      },
      {
        name: "Striped",
        code: `<div className="overflow-x-auto rounded-lg border border-gray-700">
  <table className="w-full text-sm text-left">
    <thead className="bg-gray-800 text-gray-300 uppercase text-xs">
      <tr>
        <th className="px-4 py-3">#</th>
        <th className="px-4 py-3">Product</th>
        <th className="px-4 py-3">Price</th>
        <th className="px-4 py-3">Stock</th>
      </tr>
    </thead>
    <tbody>
      {[
        { id: 1, product: "Widget A", price: "$19.99", stock: 142 },
        { id: 2, product: "Widget B", price: "$29.99", stock: 85 },
        { id: 3, product: "Widget C", price: "$9.99", stock: 300 },
        { id: 4, product: "Widget D", price: "$49.99", stock: 12 },
      ].map((row, i) => (
        <tr key={row.id} className={i % 2 === 0 ? "bg-gray-800/30" : ""}>
          <td className="px-4 py-3 text-gray-500">{row.id}</td>
          <td className="px-4 py-3 text-gray-200">{row.product}</td>
          <td className="px-4 py-3 text-gray-300">{row.price}</td>
          <td className="px-4 py-3 text-gray-300">{row.stock}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>`,
      },
    ],
  },
]);
