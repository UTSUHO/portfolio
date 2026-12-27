# 01 / Why I rebuilt the site

The previous version relied on component libraries that abstracted layout decisions away. This version rebuilds every surface from borders, grids, and type scale. The result is an interface that behaves like an industrial control panel.

> "A portfolio is a system for presenting systems."

---

# 02 / Semantic color tokens

All components reference semantic variables. Primitive colors live only in the global theme. This keeps the door open for future themes without rewriting components.

```css
--color-bg: var(--color-primitive-white);
--color-text: var(--color-primitive-black);
--color-accent: var(--color-primitive-red);
```

---

# 03 / Grid layout

Every page uses a 12-column grid with zero gutters. Panels and borders create structure on the page. The left sidebar and top status bar are fixed, leaving the content area as a stable coordinate system.

---

# 04 / Next steps

The foundation is stable. I want to develop the project pages, articles and interactions in more depth.
