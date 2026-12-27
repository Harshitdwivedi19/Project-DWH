# DWH source recovery package

This is a new Next.js scaffold reconstructed from the saved approved-design HTML, not a Git checkout or an exact pre-cat historical snapshot. The homepage retains the recovered composition and original binary artwork. Cat runtime is deliberately excluded from the Next.js application; original prototypes and model weights are archived under research and public/models.

## Run locally
Use Node.js 22 or newer. Run `npm install`, `npm run dev`, then open http://localhost:3000. Run `npm run typecheck` and `npm run build` before deployment. Dependencies are not vendored; no lockfile has been generated.

## Contents
- src/app: recovered homepage, shared layout, contact clipboard action, basic work/about/legal/404 routes.
- public/portraits: original photo-derived binary artwork.
- public/models: original neural policies, not wired into runtime.
- research/previews: unchanged historical HTML prototypes, including cat experiments.
- research/training: original Python portrait and neural training scripts. Inspect imports and paths before running.
- research/original-photos: private original photos and portrait study. Do not publish without approval.

## Remaining work
Final typography (saved source uses Arial/Georgia), editorial refinements, verified resume content, legal review, neural cat integration, real browser testing, dependency installation, production build, accessibility/performance audit and deployment. Contact uses Gmail/mailto and clipboard, not a server-side mail form. No Git commit or deployment performed.
