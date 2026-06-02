import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { RiGithubFill, RiMoonLine, RiSunLine } from "@remixicon/react";

import { blocks } from "@/components/blocks/registry";

const categories = [...new Set(blocks.map((b) => b.category))];
const prettyCategory = (c: string) => c.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="border-border bg-card text-foreground hover:bg-accent inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors"
      aria-label="Toggle dark mode"
    >
      {isDark ? <RiSunLine className="size-4" /> : <RiMoonLine className="size-4" />}
      <span className="hidden sm:inline">{mounted ? (isDark ? "Light" : "Dark") : "Theme"}</span>
    </button>
  );
}

export function App() {
  return (
    <div className="bg-background text-foreground min-h-dvh font-sans">
      <header className="border-border bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-5">
          <div className="flex items-center gap-2">
            <div className="bg-foreground text-background grid size-6 place-items-center rounded-md text-xs font-bold">m</div>
            <span className="font-semibold tracking-tight">mirror-ui</span>
          </div>
          <span className="text-muted-foreground hidden text-sm sm:inline">
            {blocks.length} blocks · {categories.length} categories
          </span>
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://github.com/keell0renz/mirror-ui"
              target="_blank"
              rel="noreferrer"
              className="border-border bg-card text-foreground hover:bg-accent inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors"
            >
              <RiGithubFill className="size-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1400px] gap-8 px-5 py-8">
        <aside className="sticky top-20 hidden h-fit w-44 shrink-0 lg:block">
          <nav className="flex flex-col gap-0.5">
            {categories.map((c) => (
              <a
                key={c}
                href={`#${c}`}
                className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-md px-2.5 py-1.5 text-sm transition-colors"
              >
                {prettyCategory(c)}
              </a>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 space-y-16">
          <section>
            <h1 className="text-3xl font-semibold tracking-tight">Component &amp; block gallery</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
              Every block from the <code className="bg-muted rounded px-1 py-0.5 text-xs">@/components/blocks</code> registry, rendered live. Toggle
              dark mode in the header. Each block is composed from the primitives in{" "}
              <code className="bg-muted rounded px-1 py-0.5 text-xs">@/components/ui</code>.
            </p>
          </section>

          {categories.map((category) => (
            <section key={category} id={category} className="scroll-mt-20">
              <h2 className="text-foreground mb-4 text-xl font-semibold tracking-tight">{prettyCategory(category)}</h2>
              <div className="space-y-6">
                {blocks
                  .filter((b) => b.category === category)
                  .map(({ slug, Component }) => (
                    <figure key={slug} className="border-border bg-card overflow-hidden rounded-xl border">
                      <figcaption className="border-border text-muted-foreground border-b px-4 py-2 font-mono text-xs">{slug}</figcaption>
                      <div className="overflow-x-auto p-5">
                        <Component />
                      </div>
                    </figure>
                  ))}
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
