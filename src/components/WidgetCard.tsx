import { useState } from "react";
import * as React from "react";
import type { WidgetDef } from "../data/registry";
import CodePlayground from "./CodePlayground";

interface Props {
  widget: WidgetDef;
}

export default function WidgetCard({ widget }: Props) {
  const [activeVariant, setActiveVariant] = useState(0);

  return (
    <section id={widget.id} className="scroll-mt-8">
      {/* Widget header */}
      <div className="mb-4">
        <h3
          className="text-base font-semibold leading-none"
          style={{ color: "var(--color-text-primary)" }}
        >
          {widget.name}
        </h3>
        {widget.description && (
          <p
            className="text-sm mt-1.5 leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {widget.description}
          </p>
        )}
      </div>

      {/* Variant tabs */}
      {widget.variants.length > 1 && (
        <div
          className="flex gap-1.5 mb-4 flex-wrap p-1 rounded-lg"
          role="tablist"
          style={{
            background: "var(--color-surface-3)",
            border: "1px solid var(--color-editor-border)",
            display: "inline-flex",
          }}
        >
          {widget.variants.map((v, i) => {
            const isActive = i === activeVariant;
            return (
              <button
                key={v.name}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveVariant(i)}
                className="variant-tab px-3 py-1.5 text-xs rounded-md font-medium min-h-[28px] select-none"
                style={
                  isActive
                    ? {
                        background: "linear-gradient(135deg, var(--color-accent) 0%, #9b86ff 100%)",
                        color: "#fff",
                        boxShadow:
                          "0 0 12px var(--color-accent-glow), inset 0 1px 0 rgba(255,255,255,0.15)",
                      }
                    : {
                        color: "var(--color-text-muted)",
                        background: "transparent",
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
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-muted)";
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  }
                }}
              >
                {v.name}
              </button>
            );
          })}
        </div>
      )}

      <CodePlayground
        key={`${widget.id}-${activeVariant}`}
        code={widget.variants[activeVariant].code}
        scope={{ React }}
      />
    </section>
  );
}
