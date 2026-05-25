import { useState, useEffect, useMemo } from "react";
import { filterCategories } from "../data/registry";
import type { Category } from "../data/registry";

interface Props {
  categories: Category[];
  onNavigate: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export default function Sidebar({ categories, onNavigate, searchQuery, onSearchChange }: Props) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(categories.map((c) => [c.name, true]))
  );
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Derive a stable primitive list of widget IDs so the IntersectionObserver
  // effect only re-runs when the actual set of IDs changes, not on every
  // render caused by a new `categories` array reference.
  const allWidgetIds = useMemo(
    () => categories.flatMap((c) => c.widgets.map((w) => w.id)).join(","),
    [categories]
  );

  useEffect(() => {
    const ids = allWidgetIds ? allWidgetIds.split(",") : [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [allWidgetIds]);

  function toggle(name: string) {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  function handleNav(id: string) {
    onNavigate(id);
    setMobileOpen(false);
    window.location.hash = id;
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        document.getElementById("widget-search")?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredCategories = useMemo(
    () => filterCategories(categories, searchQuery),
    [categories, searchQuery]
  );

  const totalWidgets = categories.reduce((n, c) => n + c.widgets.length, 0);

  const sidebar = (
    <nav
      aria-label="Widget navigation"
      className="w-64 h-screen overflow-y-auto fixed top-0 left-0 z-40 flex flex-col"
      style={{
        background: "var(--color-surface)",
        borderRight: "1px solid var(--color-editor-border)",
      }}
    >
      {/* Logo / Brand */}
      <div
        className="px-4 pt-5 pb-4"
        style={{ borderBottom: "1px solid var(--color-editor-border)" }}
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent-dim) 0%, rgba(124,134,255,0.08) 100%)",
              border: "1px solid rgba(124,134,255,0.2)",
            }}
          >
            {/* React atom SVG instead of emoji */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ color: "var(--color-accent)" }}
            >
              <circle cx="12" cy="12" r="2" fill="currentColor" strokeWidth="0" />
              <ellipse cx="12" cy="12" rx="10" ry="4" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
            </svg>
          </div>
          <div>
            <p
              className="text-sm font-semibold leading-none"
              style={{ color: "var(--color-text-primary)" }}
            >
              React Widgets
            </p>
            <p
              className="text-xs mt-0.5"
              style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-code)" }}
            >
              cheatsheet
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            style={{ color: "var(--color-text-muted)" }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            id="widget-search"
            type="text"
            placeholder="Search... (Ctrl+K)"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg transition-all duration-150"
            style={{
              background: "var(--color-surface-2)",
              border: "1px solid var(--color-editor-border)",
              color: "var(--color-text-primary)",
              outline: "none",
              fontFamily: "var(--font-code)",
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLInputElement).style.borderColor = "var(--color-accent)";
              (e.currentTarget as HTMLInputElement).style.background = "var(--color-editor-bg)";
              (e.currentTarget as HTMLInputElement).style.boxShadow =
                "0 0 0 3px var(--color-accent-glow)";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLInputElement).style.borderColor =
                "var(--color-editor-border)";
              (e.currentTarget as HTMLInputElement).style.background = "var(--color-surface-2)";
              (e.currentTarget as HTMLInputElement).style.boxShadow = "none";
            }}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded flex items-center justify-center transition-colors"
              aria-label="Clear search"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-muted)";
              }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                <path d="M1 1l8 8M9 1l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Nav items */}
      <div className="flex-1 overflow-y-auto px-2 py-3">
        {filteredCategories.map((cat) => (
          <div key={cat.name} className="mb-1">
            {/* Category toggle */}
            <button
              onClick={() => toggle(cat.name)}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md mb-0.5 transition-colors duration-100"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-secondary)";
                (e.currentTarget as HTMLButtonElement).style.background =
                  "var(--color-surface-hover)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-muted)";
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              }}
            >
              <span className="text-sm leading-none">{cat.icon}</span>
              <span
                className="flex-1 text-left text-xs font-semibold uppercase"
                style={{ letterSpacing: "0.08em", fontFamily: "var(--font-code)" }}
              >
                {cat.name}
              </span>
              {/* Chevron */}
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: expanded[cat.name] ? "rotate(0deg)" : "rotate(-90deg)",
                  transition: "transform 150ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                <path d="M2 4l3 3 3-3" />
              </svg>
            </button>

            {/* Widget items */}
            {expanded[cat.name] && (
              <div
                className="ml-3 pl-2 mb-2"
                style={{ borderLeft: "1px solid var(--color-editor-border)" }}
              >
                {cat.widgets.map((w) => {
                  const isActive = activeId === w.id;
                  return (
                    <button
                      key={w.id}
                      onClick={() => handleNav(w.id)}
                      aria-current={isActive ? "page" : undefined}
                      className="sidebar-item block w-full text-left px-2.5 py-1.5 text-xs rounded-r-md"
                      style={
                        isActive
                          ? {
                              color: "var(--color-accent)",
                              background:
                                "linear-gradient(90deg, var(--color-accent-glow) 0%, transparent 80%)",
                              borderLeft: "2px solid var(--color-accent)",
                              marginLeft: "-1px",
                              fontWeight: 500,
                            }
                          : {
                              color: "var(--color-text-muted)",
                            }
                      }
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "var(--color-text-secondary)";
                          (e.currentTarget as HTMLButtonElement).style.background =
                            "var(--color-surface-hover)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "var(--color-text-muted)";
                          (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                        }
                      }}
                    >
                      {w.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className="px-4 py-3"
        style={{ borderTop: "1px solid var(--color-editor-border)" }}
      >
        <p
          className="text-xs"
          style={{ color: "var(--color-text-faint)", fontFamily: "var(--font-code)" }}
        >
          {totalWidgets} widgets · react-live
        </p>
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg transition-colors"
        style={{
          background: "var(--color-surface-2)",
          border: "1px solid var(--color-editor-border)",
          color: "var(--color-accent)",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {mobileOpen ? (
            <>
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </>
          ) : (
            <>
              <path d="M3 12h18" />
              <path d="M3 6h18" />
              <path d="M3 18h18" />
            </>
          )}
        </svg>
      </button>

      <div className="hidden lg:block">{sidebar}</div>

      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-30"
            style={{ background: "rgba(0,0,0,0.75)" }}
            onClick={() => setMobileOpen(false)}
          />
          <div className="lg:hidden">{sidebar}</div>
        </>
      )}
    </>
  );
}
