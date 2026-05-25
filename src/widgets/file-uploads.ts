import { registerWidgets } from "../data/registry";

registerWidgets("Advanced", "🔧", [
  {
    id: "file-uploads",
    name: "File Upload",
    description: "Drag-and-drop zones, file input buttons, and upload progress",
    category: "Advanced",
    variants: [
      {
        name: "Drop Zone",
        code: `function DropZone() {
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState([]);
  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    setFiles(Array.from(e.dataTransfer?.files || []));
  }
  function handleChange(e) {
    setFiles(Array.from(e.target.files || []));
  }
  return (
    <div className="max-w-sm">
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={\`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer \${
          dragging ? "border-blue-500 bg-blue-500/10" : "border-gray-600 hover:border-gray-500"
        }\`}
      >
        <span className="text-3xl block mb-2">📁</span>
        <p className="text-sm text-gray-300">Drag & drop files here</p>
        <p className="text-xs text-gray-500 mt-1">or</p>
        <label className="mt-2 inline-block px-4 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
          Browse
          <input type="file" multiple onChange={handleChange} className="hidden"/>
        </label>
      </div>
      {files.length > 0 && (
        <div className="mt-3 space-y-1">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-300 bg-gray-800 px-3 py-1.5 rounded">
              <span>📄</span>
              <span className="truncate">{f.name}</span>
              <span className="text-xs text-gray-500 ml-auto">{(f.size / 1024).toFixed(1)}KB</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
render(<DropZone/>)`,
      },
      {
        name: "Button Style",
        code: `function FileButton() {
  const [file, setFile] = React.useState(null);
  return (
    <div className="flex items-center gap-3">
      <label className="px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 cursor-pointer text-sm font-medium transition-colors">
        Choose File
        <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} className="hidden"/>
      </label>
      <span className="text-sm text-gray-400">{file ? file.name : "No file chosen"}</span>
    </div>
  );
}
render(<FileButton/>)`,
      },
    ],
  },
]);
