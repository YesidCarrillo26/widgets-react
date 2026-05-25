import { useState, useEffect, useMemo } from "react";
import { categories, filterCategories } from "./data/registry";
import Sidebar from "./components/Sidebar";
import WidgetCard from "./components/WidgetCard";

// Side-effect import: registers all widgets into categories[]
import "./widgets/index";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  function handleNavigate(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const filteredCategories = useMemo(
    () => filterCategories(categories, searchQuery),
    [searchQuery]
  );

  const totalWidgets = categories.reduce((n, c) => n + c.widgets.length, 0);

  return (
    <div className="min-h-screen" style={{ background: "var(--color-surface)" }}>
      <Sidebar
        categories={categories}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="lg:ml-64">
        {/* Page header */}
        <div
          className="border-b px-8 py-7"
          style={{
            borderColor: "var(--color-editor-border)",
            background:
              "linear-gradient(180deg, var(--color-surface-2) 0%, var(--color-surface) 100%)",
          }}
        >
          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="px-2 py-0.5 text-xs font-semibold rounded tracking-wide"
                style={{
                  background: "var(--color-accent-dim)",
                  color: "var(--color-accent)",
                  border: "1px solid rgba(124,134,255,0.25)",
                  fontFamily: "var(--font-code)",
                }}
              >
                v1.0
              </span>
              <span style={{ color: "var(--color-text-faint)" }}>·</span>
              <span
                className="text-xs tabular-nums"
                style={{
                  color: "var(--color-text-muted)",
                  fontFamily: "var(--font-code)",
                }}
              >
                {totalWidgets} components
              </span>
            </div>
            <h1
              className="text-2xl font-bold tracking-tight leading-none"
              style={{ color: "var(--color-text-primary)" }}
            >
              React Widget Cheatsheet
            </h1>
            <p
              className="text-sm mt-2 leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Live-editable component examples. Edit any code block — preview updates instantly.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-10 max-w-4xl">
          <div className="space-y-16">
            {filteredCategories.map((cat) => (
              <section key={cat.name}>
                {/* Category header */}
                <div className="flex items-center gap-3 mb-7">
                  <div className="flex items-center gap-2.5 shrink-0">
                    <h2
                      className="text-xs font-bold uppercase"
                      style={{
                        color: "var(--color-text-muted)",
                        fontFamily: "var(--font-code)",
                        letterSpacing: "0.12em",
                      }}
                    >
                      {cat.icon}&nbsp;&nbsp;{cat.name}
                    </h2>
                    <span
                      className="text-xs tabular-nums px-1.5 py-0.5 rounded"
                      style={{
                        color: "var(--color-text-faint)",
                        background: "var(--color-surface-3)",
                        fontFamily: "var(--font-code)",
                        border: "1px solid var(--color-editor-border)",
                      }}
                    >
                      {cat.widgets.length}
                    </span>
                  </div>
                  <div className="flex-1 h-px category-divider" />
                </div>

                <div className="space-y-10">
                  {cat.widgets.map((widget) => (
                    <WidgetCard key={widget.id} widget={widget} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {filteredCategories.length === 0 && (
            <div className="empty-state flex flex-col items-center justify-center py-28 text-center">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                style={{
                  background: "var(--color-surface-3)",
                  border: "1px solid var(--color-editor-border)",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
              <p
                className="text-sm font-medium mb-1"
                style={{ color: "var(--color-text-secondary)" }}
              >
                No widgets match
              </p>
              <p
                className="text-xs mb-5"
                style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-code)" }}
              >
                &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 text-xs font-medium rounded-lg transition-all duration-150"
                style={{
                  background: "var(--color-accent-dim)",
                  color: "var(--color-accent)",
                  border: "1px solid rgba(124,134,255,0.2)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "var(--color-accent)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "var(--color-accent-dim)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--color-accent)";
                }}
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
