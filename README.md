# mirror-ui

A custom React component library + block collection. The **design language** is [AlignUI](https://www.alignui.com/); the **structure** is shadcn-style (unstyled [Radix](https://www.radix-ui.com/) primitives + [Tailwind v4](https://tailwindcss.com/) + a `cn()` class merger). Built for React 19.

- **`src/components/ui/`** — ~60 low-level primitives (`button`, `input`, `select`, `switch`, `table`, `tooltip`, `command-menu`, `file-upload`, …). Most expose a namespaced API (`import * as Button from "@/components/ui/button"` → `<Button.Root>`).
- **`src/components/blocks/`** — ~80 ready-made compositions across 11 categories (`auth-card`, `hero`, `pricing`, `footer`, `ai-chat`, `command-menu`, `drawer`, `dropdown`, `notification`, `accordion`, `table`). Cataloged in `src/components/blocks/registry.ts`.

> Extracted from a production app to share. It's source-you-copy, not (yet) an npm package.

## Run the gallery

```bash
pnpm install
pnpm dev      # http://localhost:5173 — every block, with a dark-mode toggle
```

`pnpm build` produces a static bundle in `dist/`.

## Using it in your own project

This is **copy-in source**, the shadcn way — drop the folders into your app and own the code.

1. Copy `src/components/ui`, `src/components/blocks`, `src/lib/utils/cn.ts`, `src/hooks/use-tab-observer.ts`, and `src/styles/mirror-ui.css` into your project, keeping a `@/* → src/*` path alias (tsconfig `paths` + your bundler alias).
2. Install the runtime deps (see `package.json` `dependencies`).
3. Import the theme **once** at your app root and load Tailwind:

   ```css
   /* app.css */
   @import "tailwindcss";
   @import "tw-animate-css";
   @import "shadcn/tailwind.css";
   @import "./mirror-ui.css"; /* the design tokens */
   ```

4. The whole system is **scoped to `.mirror-ui`** and dark mode is driven by a `.dark` class on `<html>` (it pairs with [`next-themes`](https://github.com/pacem/next-themes) out of the box):

   ```html
   <body class="mirror-ui">
     ...
   </body>
   ```

5. Use it:

   ```tsx
   import * as Button from "@/components/ui/button";
   import AuthCard from "@/components/blocks/auth-card/auth-card-01";

   export function Example() {
     return (
       <div>
         <Button.Root variant="primary">Click me</Button.Root>
         <AuthCard />
       </div>
     );
   }
   ```

### A note on Next.js

A handful of **blocks** (heroes, footers, pricing, auth cards) import `next/link` and `next/image` — the library was born in a Next.js app. The `ui/` primitives are framework-free.

- **In a Next.js app:** works as-is.
- **In a non-Next app (like this demo):** alias those two imports to lightweight `<a>` / `<img>` shims. See `vite.config.ts` and `src/demo/next-shims/` for a working example.

## Layout

```
src/
  components/
    ui/            # primitives  (namespaced exports, e.g. Button.Root)
    blocks/        # compositions (registry.ts catalogs all of them)
  lib/utils/cn.ts  # clsx + tailwind-merge, AlignUI typography-aware
  hooks/           # use-tab-observer (used by the tab-menu primitives)
  styles/
    mirror-ui.css  # the design tokens + animations (the heart of the look)
    globals.css    # demo entry: tailwind + tokens + base layer
  demo/            # the gallery app (not part of the library itself)
```

## Credits

Design language © [AlignUI](https://www.alignui.com/). Built on [Radix UI](https://www.radix-ui.com/), [Tailwind CSS](https://tailwindcss.com/), [Remix Icon](https://remixicon.com/), [cmdk](https://cmdk.paco.me/), and [sonner](https://sonner.emilkowal.ski/). Library code MIT (see `LICENSE`).
