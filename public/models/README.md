# DWH 3D Model Directory

Place your custom 3D model files in this directory:

- `jarvis.obj` — 3D Model loaded for JARVIS (Male Avatar).
- `friday.fbx` — 3D Model loaded for FRIDAY (Female Avatar).

When these files are present, the Three.js WebGL canvas on `/3d` will automatically load and render them with 360-degree OrbitControls and glowing holographic shader materials!
If no custom file is present, the canvas dynamically renders a 3D volumetric neural wireframe mesh.
