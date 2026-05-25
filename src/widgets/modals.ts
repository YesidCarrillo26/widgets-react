import { registerWidgets } from "../data/registry";

registerWidgets("Feedback", "💬", [
  {
    id: "modals",
    name: "Modal",
    description: "Dialog overlays for confirmations, forms, and info",
    category: "Feedback",
    variants: [
      {
        name: "Basic",
        code: `function Modal() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Open Modal
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background: "rgba(0,0,0,0.6)"}}>
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 max-w-md w-full shadow-xl">
            <h2 className="text-lg font-semibold text-gray-100">Modal Title</h2>
            <p className="mt-2 text-sm text-gray-400">This is a basic modal dialog. Click the button below to close it.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setOpen(false)} className="px-3 py-1.5 text-sm text-gray-400 hover:text-gray-200">Cancel</button>
              <button onClick={() => setOpen(false)} className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
render(<Modal/>)`,
      },
      {
        name: "Danger Confirm",
        code: `function DangerModal() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
        Delete Item
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background: "rgba(0,0,0,0.6)"}}>
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 max-w-sm w-full shadow-xl">
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl">⚠️</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-100 text-center mt-3">Delete permanently?</h2>
            <p className="mt-1 text-sm text-gray-400 text-center">This action cannot be undone.</p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setOpen(false)} className="flex-1 px-3 py-2 text-sm text-gray-300 bg-gray-700 rounded-lg hover:bg-gray-600">Cancel</button>
              <button onClick={() => setOpen(false)} className="flex-1 px-3 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
render(<DangerModal/>)`,
      },
    ],
  },
]);
