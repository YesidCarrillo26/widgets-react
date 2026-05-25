import { registerWidgets } from "../data/registry";

registerWidgets("Feedback", "💬", [
  {
    id: "dialogs",
    name: "Confirmation Dialog",
    description: "Confirm/cancel dialogs for destructive or important actions",
    category: "Feedback",
    variants: [
      {
        name: "Prompt",
        code: `function PromptDialog() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");
  const [result, setResult] = React.useState("");
  function confirm() {
    setResult(value);
    setOpen(false);
    setValue("");
  }
  return (
    <div>
      <button onClick={() => setOpen(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Rename Item
      </button>
      {result && <p className="mt-2 text-sm text-green-400">Renamed to: {result}</p>}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background: "rgba(0,0,0,0.6)"}}>
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 max-w-sm w-full">
            <h3 className="text-base font-semibold text-gray-100">Rename item</h3>
            <input value={value} onChange={e => setValue(e.target.value)} placeholder="New name..."
              className="mt-3 w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500" autoFocus/>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => { setOpen(false); setValue(""); }} className="px-3 py-1.5 text-sm text-gray-400 hover:text-gray-200">Cancel</button>
              <button onClick={confirm} disabled={!value} className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-40">Rename</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
render(<PromptDialog/>)`,
      },
    ],
  },
]);
