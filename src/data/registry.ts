export interface WidgetVariant {
  name: string;
  code: string;
}

export interface WidgetDef {
  id: string;
  name: string;
  description: string;
  category: string;
  variants: WidgetVariant[];
}

export interface Category {
  name: string;
  icon: string;
  widgets: WidgetDef[];
}

// Module-level registry. Mutated only by registerWidgets() during module
// initialisation (before any React render). Treat as read-only after that.
export const categories: Category[] = [];

export function registerWidgets(catName: string, icon: string, widgets: WidgetDef[]) {
  let cat = categories.find((c) => c.name === catName);
  if (!cat) {
    cat = { name: catName, icon, widgets: [] };
    categories.push(cat);
  }
  cat.widgets.push(...widgets);
}

/**
 * Filter categories (and their widgets) by a search query.
 * Returns a new array — the originals are not mutated.
 * Categories with no matching widgets are excluded.
 */
export function filterCategories(cats: Category[], query: string): Category[] {
  if (!query) return cats;
  const q = query.toLowerCase();
  return cats
    .map((cat) => ({
      ...cat,
      widgets: cat.widgets.filter((w) => w.name.toLowerCase().includes(q)),
    }))
    .filter((cat) => cat.widgets.length > 0);
}
