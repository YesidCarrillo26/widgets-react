import { registerWidgets } from "../data/registry";

registerWidgets("Core Inputs", "⌨", [
  {
    id: "textareas",
    name: "Textarea",
    description: "Multi-line text inputs with auto-resize, character count, and styles",
    category: "Core Inputs",
    variants: [
      {
        name: "Basic",
        code: `<div className="max-w-sm">
  <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
  <textarea
    rows={4}
    placeholder="Write your message..."
    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-y"
  />
</div>`,
      },
      {
        name: "With Counter",
        code: `function CountedTextarea() {
  const [text, setText] = React.useState("");
  const max = 200;
  return (
    <div className="max-w-sm">
      <label className="block text-sm font-medium text-gray-300 mb-1">Bio</label>
      <textarea
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, max))}
        placeholder="Tell us about yourself..."
        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500 resize-none"
      />
      <p className={\`text-xs text-right mt-1 \${text.length >= max ? "text-red-400" : "text-gray-500"}\`}>
        {text.length}/{max}
      </p>
    </div>
  );
}
render(<CountedTextarea/>)`,
      },
      {
        name: "Auto Resize",
        code: `function AutoTextarea() {
  const ref = React.useRef(null);
  function handleInput(e) {
    const el = e.target;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }
  return (
    <div className="max-w-sm">
      <label className="block text-sm font-medium text-gray-300 mb-1">Notes</label>
      <textarea
        ref={ref}
        onInput={handleInput}
        rows={2}
        placeholder="Start typing — I'll grow..."
        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500 resize-none overflow-hidden transition-all"
      />
    </div>
  );
}
render(<AutoTextarea/>)`,
      },
    ],
  },
]);
