import { registerWidgets } from "../data/registry";

registerWidgets("Advanced", "🔧", [
  {
    id: "datepickers",
    name: "Date Picker",
    description: "Date input fields with native and styled variants",
    category: "Advanced",
    variants: [
      {
        name: "Native Input",
        code: `function DatePicker() {
  const [date, setDate] = React.useState("");
  return (
    <div className="max-w-sm">
      <label className="block text-sm font-medium text-gray-300 mb-1">Select Date</label>
      <input type="date" value={date} onChange={e => setDate(e.target.value)}
        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
      {date && <p className="mt-2 text-sm text-gray-400">Selected: <span className="text-blue-400">{date}</span></p>}
    </div>
  );
}
render(<DatePicker/>)`,
      },
      {
        name: "Date + Time",
        code: `function DateTimePicker() {
  const [date, setDate] = React.useState("");
  const [time, setTime] = React.useState("");
  return (
    <div className="max-w-sm space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Date</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Time</label>
        <input type="time" value={time} onChange={e => setTime(e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
      </div>
      {date && time && <p className="text-sm text-gray-400">Scheduled: <span className="text-blue-400">{date} at {time}</span></p>}
    </div>
  );
}
render(<DateTimePicker/>)`,
      },
    ],
  },
]);
