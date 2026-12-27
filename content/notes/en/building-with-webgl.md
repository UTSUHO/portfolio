# 01 / Starting with Three.js

Most WebGL work begins safely inside a framework. Three.js provides scene graphs, materials, and loaders that let you ship visuals without touching raw buffer calls. That safety is a good starting point, but it can also hide the cost of each draw call.

I learned to account for the cost of the scene graph. Every object carries matrix updates, frustum checks, and uniform uploads. Large scenes need visibility culling and batching regardless of the framework.

---

# 02 / A first shader

Once you write your first fragment shader, the pipeline stops feeling like magic and starts feeling like a contract. Inputs, outputs, and precision all have visible consequences.

- Start with a single full-screen quad before moving to meshes.
- Use `discard` sparingly. It can interfere with early depth testing.
- Prefer `mediump` unless the visual artifact proves otherwise.

---

# 03 / Measuring performance

Profiling WebGL is different from profiling JavaScript. The GPU is asynchronous, and frame timing tools vary across browsers. The most reliable signal is still a controlled before-and-after measurement.

1. Establish a baseline frame time.
2. Change one variable at a time.
3. Record on multiple devices and drivers.
4. Document the result next to the change.

---

# 04 / Next steps

I want to explore transform feedback, instancing and raw WebGL 2 for experiments that are expensive to express with Three.js.
