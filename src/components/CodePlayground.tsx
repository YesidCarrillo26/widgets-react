import { useState, useEffect, useCallback, Component } from "react";
import type { ReactNode, ErrorInfo } from "react";
import { LiveProvider, LiveEditor, LiveError, LivePreview } from "react-live";

interface Props {
  code: string;
  scope?: Record<string, unknown>;
}

// Error boundary so a broken widget doesn't crash the surrounding page.
interface ErrorBoundaryState {
  error: Error | null;
}

class PlaygroundErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[CodePlayground] render error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          className="text-xs px-4 py-2"
          style={{
            background: "rgba(248,113,113,0.08)",
            color: "var(--color-error)",
            fontFamily: "var(--font-code)",
          }}
        >
          {this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

export default function CodePlayground({ code, scope }: Props) {
  const [copied, setCopied] = useState(false);
  // currentCode tracks live edits; re-sync whenever the prop changes
  // (e.g. when the user switches variant tabs in WidgetCard).
  const [currentCode, setCurrentCode] = useState(code);

  useEffect(() => {
    setCurrentCode(code);
  }, [code]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [currentCode]);

  const noInline = code.includes("render(");

  return (
    <PlaygroundErrorBoundary>
      <LiveProvider code={currentCode} scope={scope} noInline={noInline}>
        <div
          className="widget-frame rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--color-editor-border)" }}
        >
          {/* Preview panel */}
          <div
            className="preview-area p-5 min-h-20"
            style={{ borderBottom: "1px solid var(--color-editor-border)" }}
          >
            {/* Traffic light dots — framing cue */}
            <div className="flex items-center gap-1.5 mb-3.5" aria-hidden="true">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: "#ff5f57", opacity: 0.7 }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: "#febc2e", opacity: 0.7 }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: "#28c840", opacity: 0.7 }}
              />
              <span
                className="ml-auto text-xs select-none"
                style={{ color: "var(--color-text-faint)", fontFamily: "var(--font-code)" }}
              >
                preview
              </span>
            </div>
            <LivePreview />
          </div>

          {/* Error display */}
          <LiveError
            className="text-xs px-4 py-2"
            style={{
              background: "rgba(248,113,113,0.08)",
              color: "var(--color-error)",
              fontFamily: "var(--font-code)",
              borderBottom: "1px solid rgba(248,113,113,0.15)",
            }}
          />

          {/* Editor toolbar */}
          <div
            className="flex items-center justify-between px-4 py-2"
            style={{
              background: "var(--color-editor-bg)",
              borderBottom: "1px solid var(--color-editor-border)",
            }}
          >
            <div className="flex items-center gap-2">
              {/* File-type badge */}
              <span
                className="text-xs font-semibold px-1.5 py-0.5 rounded select-none"
                style={{
                  background: "var(--color-accent-dim)",
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-code)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.08em",
                }}
              >
                JSX
              </span>
              <span
                className="text-xs select-none"
                style={{ color: "var(--color-text-faint)", fontFamily: "var(--font-code)" }}
              >
                editable
              </span>
            </div>

            {/* Copy button */}
            <button
              onClick={handleCopy}
              className="copy-btn flex items-center gap-1.5 px-3 py-1 text-xs rounded-md font-medium"
              style={
                copied
                  ? {
                      background: "rgba(52,211,153,0.12)",
                      color: "var(--color-success)",
                      border: "1px solid rgba(52,211,153,0.2)",
                    }
                  : {
                      background: "var(--color-accent-dim)",
                      color: "var(--color-text-secondary)",
                      border: "1px solid var(--color-editor-border)",
                    }
              }
              onMouseEnter={(e) => {
                if (!copied) {
                  (e.currentTarget as HTMLButtonElement).style.background = "var(--color-accent)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-accent)";
                }
              }}
              onMouseLeave={(e) => {
                if (!copied) {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "var(--color-accent-dim)";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "var(--color-text-secondary)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "var(--color-editor-border)";
                }
              }}
            >
              {copied ? (
                <>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 6l3 3 5-5" />
                  </svg>
                  Copied
                </>
              ) : (
                <>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          </div>

          {/* Code editor */}
          <div style={{ background: "var(--color-editor-bg)" }}>
            <LiveEditor onChange={setCurrentCode} />
          </div>
        </div>
      </LiveProvider>
    </PlaygroundErrorBoundary>
  );
}
