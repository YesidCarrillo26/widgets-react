import { registerWidgets } from "../data/registry";

registerWidgets("Forms", "📋", [
  {
    id: "forms",
    name: "Form",
    description: "Complete form patterns with validation, layout, and submit handling",
    category: "Forms",
    variants: [
      {
        name: "Login",
        code: `function LoginForm() {
  const [loading, setLoading] = React.useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }
  return (
    <form onSubmit={handleSubmit} className="max-w-sm space-y-4 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
      <h2 className="text-lg font-semibold text-gray-100">Sign In</h2>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
        <input type="email" required placeholder="you@example.com"
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500"/>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
        <input type="password" required placeholder="••••••••"
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500"/>
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded accent-blue-500"/>
          <span className="text-sm text-gray-400">Remember me</span>
        </label>
        <a href="#" className="text-sm text-blue-400 hover:underline">Forgot password?</a>
      </div>
      <button type="submit" disabled={loading}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium">
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
render(<LoginForm/>)`,
      },
      {
        name: "Contact",
        code: `function ContactForm() {
  const [sent, setSent] = React.useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }
  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
      <h2 className="text-lg font-semibold text-gray-100">Contact Us</h2>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">First name</label>
          <input required className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Last name</label>
          <input required className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
        <input type="email" required className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
        <textarea rows={4} required className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500 resize-y"/>
      </div>
      {sent && <p className="text-sm text-green-400">Message sent successfully!</p>}
      <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
        Send Message
      </button>
    </form>
  );
}
render(<ContactForm/>)`,
      },
      {
        name: "Multi-step",
        code: `function StepForm() {
  const [step, setStep] = React.useState(1);
  return (
    <div className="max-w-sm p-6 bg-gray-800/50 rounded-xl border border-gray-700">
      <div className="flex items-center gap-2 mb-4">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={s}>
            <div className={\`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium \${
              s <= step ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-400"
            }\`}>{s}</div>
            {s < 3 && <div className={\`flex-1 h-0.5 \${s < step ? "bg-blue-600" : "bg-gray-700"}\`}/>}
          </React.Fragment>
        ))}
      </div>
      {step === 1 && (
        <div className="space-y-3">
          <h3 className="font-medium text-gray-200">Account</h3>
          <input placeholder="Email" className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
          <input type="password" placeholder="Password" className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-3">
          <h3 className="font-medium text-gray-200">Profile</h3>
          <input placeholder="Full name" className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
          <input placeholder="Company" className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:border-blue-500"/>
        </div>
      )}
      {step === 3 && (
        <div className="text-center py-4">
          <p className="text-green-400 text-lg font-medium">All done!</p>
          <p className="text-sm text-gray-500 mt-1">Your account is ready.</p>
        </div>
      )}
      <div className="flex justify-between mt-4">
        <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}
          className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200 disabled:opacity-30">
          Back
        </button>
        <button onClick={() => setStep(Math.min(3, step + 1))} disabled={step === 3}
          className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-30">
          {step === 2 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
render(<StepForm/>)`,
      },
    ],
  },
]);
