# mirror-ui Block Authoring Pattern

This document captures the **exact conventions** used in the LoginCard reference implementation. Fan-out agents MUST follow this verbatim.

---

## 1. Directory layout

```
src/components/mirror-ui/blocks/
  <category>/                  # e.g. auth/
    _shared/                   # shared primitives used by multiple classes in the category
      <primitive>.tsx          # e.g. auth-card-stage.tsx, auth-icon-badge.tsx
      index.ts                 # barrel: export * as AuthCardStage from "./auth-card-stage";
    <block-name>/              # e.g. login-card/
      <block-name>.tsx         # main implementation — all parts, hook, presets
      index.ts                 # barrel: export * from "./<block-name>";
      <block-name>-demo-data.ts  # co-located static fixtures + type exports for showcase
```

Rules:

- Every category gets a `_shared/` directory with shared primitives.
- Each block class gets its own sub-directory.
- The main file is named after the block (kebab-case matches the directory).
- `index.ts` is always just `export * from "./<file>"`.

---

## 2. Token usage

**Block files consume roles/slots, not raw ramps.**

```tsx
// ✅ correct — shadcn role schema (see DESIGN.md §1.0)
"bg-card"; // card surface
"text-foreground"; // primary foreground
"ring-border"; // ring / border
"bg-error-lighter text-error-dark"; // semantic accent (palette kept as-is)

// ❌ wrong — never in block files
"bg-neutral-50";
"text-red-700";
"border-gray-200";
```

Role/slot tokens live in `mirror-ui.css` under the "Block Role + Slot Layer" comment. New semantic roles go there first before being used in components.

---

## 3. Compound part structure with `tv()`

```tsx
// 1. Define ALL slot classes in a single tv() call at the top
const loginCardVariants = tv({
  slots: {
    root: ["flex w-full flex-col", "transition-opacity duration-200"],
    header: "flex flex-col items-center",
    // ... one slot per part
  },
  variants: {
    surface: { flat: { root: "bg-card shadow-regular-xs rounded-3xl" }, carded: { root: "bg-card rounded-3xl" } },
    size: { default: { root: "max-w-[440px] gap-6 p-5 md:p-8" } },
    disabled: { true: { root: "pointer-events-none opacity-50" } },
  },
  defaultVariants: { surface: "flat", size: "default", disabled: false },
});

// 2. Shared props type
type MyCardVariantProps = VariantProps<typeof loginCardVariants>;

// 3. Context carries variant props so sub-parts can consume them
interface MyCardContextValue { variants: MyCardVariantProps; }
const MyCardContext = React.createContext<MyCardContextValue>({ variants: {} });

// 4. Each part function calls the tv() slots with context variants
function MyCardHeader({ className, children, ...rest }: ...) {
  const { variants } = React.useContext(MyCardContext);
  const { header } = loginCardVariants(variants);
  return <div className={header({ class: className })} {...rest}>{children}</div>;
}
MyCardHeader.displayName = "MyCard.Header"; // dot-namespace displayName
```

Rules:

- **Root owns layout + surface + disabled state.** Root receives all variant props and writes them into context.
- **Sub-parts own padding/content.** They read variants from context.
- All `tv()` slots/variants live in ONE call at the top of the file.
- No JSX conditionals for styling — everything goes in `tv()` compound variants or `cn()`.

---

## 4. Headless hook shape

```ts
export interface UseMyCardOptions { externalSomeState?: boolean; }
export interface UseMyCardReturn {
  // uncontrolled UI state
  showPassword: boolean;
  toggleShowPassword: () => void;
  // detection/computed state
  capsLockOn: boolean;
}

export function useMyCard(opts: UseMyCardOptions = {}): UseMyCardReturn { ... }
```

Rules:

- Lives in the same file as the compound component (not a separate file for blocks).
- Manages ONLY uncontrolled local state (reveal toggles, caps-lock detection, countdowns).
- All auth-meaningful state (errors, pending, rate-limit) is CONTROLLED via props.
- Hook name matches the component name: `useLoginCard`, `useSignUpCard`, etc.

---

## 5. Controlled props convention (mutation-UX contract)

Every block class exposes:

```ts
interface MyCardProps {
  pending?: boolean;         // disables conflicting controls, shows spinner
  formError?: string;        // inline error at the surface that triggered the action
  <field>Error?: string;     // per-field errors
  errorAction?: { label: string; onAction: () => void }; // CTA inside error banner
  rateLimitExpiresAt?: Date; // drives countdown; shows rate-limit banner
  successMessage?: string;   // shows success state
  disabled?: boolean;        // whole card disabled (pointer-events-none + opacity)
  onSubmit?: (payload: PayloadType) => void;
  // ...other callbacks
}
```

Rules:

- Keep fields/dialogs MOUNTED while `pending=true` — only disable the conflicting controls.
- Show inline errors at the surface that triggered the action (`formError` in the card, not a toast).
- Close/reset only after confirmed success.
- `rateLimitExpiresAt` is a `Date` — the component runs its own countdown with `useEffect`.

---

## 6. Preset pattern

Presets are thin named compositions — no duplicated markup:

```tsx
function PresetClassic(props: Omit<LoginCardProps, "headerVariant" | "socialPosition">) {
  return (
    <LoginCardComposed
      headerVariant="logo"
      socialPosition="after-fields"
      socialLayout="horizontal-grid"
      providers={props.providers ?? ["google", "apple"]}
      {...props}
    />
  );
}
PresetClassic.displayName = "LoginCard.Presets.Classic";

const Presets = { Classic: PresetClassic, SocialFirst: PresetSocialFirst, ... };
```

Export `Presets` as a namespace object so callers write `LoginCard.Presets.Classic`.

---

## 7. Export pattern

The main block file exports ALL parts individually (dot-namespace displayName), the composed convenience component, the headless hook, and the Presets object:

```ts
// At the bottom of login-card.tsx:
export {
  LoginCardRoot as Root,
  LoginCardHeader as Header,
  // ... all parts
  LoginCardComposed as LoginCard,
  Presets,
  useLoginCard,
};
```

The barrel `index.ts` is always:

```ts
export * from "./login-card";
```

The mirror-ui `index.ts` gets a new line:

```ts
export * as LoginCard from "./blocks/auth/login-card/login-card";
```

Callers can then:

```tsx
import * as LoginCard from "@/components/mirror-ui/blocks/auth/login-card";
<LoginCard.Root surface="carded">
  <LoginCard.Header>...</LoginCard.Header>
  <LoginCard.Submit label="Sign in" pending={false} />
</LoginCard.Root>

// Or use the composed convenience component:
<LoginCard.LoginCard providers={["google"]} pending={false} />

// Or use a preset:
<LoginCard.Presets.Classic />
```

---

## 8. Showcase wiring

### When the registry `[category]` page is enough:

Add a static entry to `blocks/registry.ts` if your block is a single static snapshot (no interactive state needed in the gallery).

### When a dedicated route is needed (recommended for stateful blocks):

Create `src/app/mirror-ui/blocks/<block-name>/page.tsx` as a `"use client"` page that:

1. Has a state picker (simple button row mapping to every matrix state).
2. Renders all config permutations in a 2-col grid.
3. Each config card passes through the active state via `stateProps`.
4. Shows carded variants (wrapped in `AuthCardStage.Root`) and presets sections.

Add a nav link in `src/app/mirror-ui/layout.tsx` for quick access.

Demo fixtures live in `<block-name>-demo-data.ts` co-located with the block, NOT in the showcase route.

---

## 9. Full state matrix (mandatory)

A block is NOT done until all states render. For auth blocks the matrix is:

`idle` · `pending` · `email-error` · `password-error` · `form-error` (invalid creds) · `oauth-pending` · `unverified-email` (CTA) · `rate-limited` (countdown) · `success` · `disabled`

Add any block-specific states on top. Demonstrate all of them in the showcase.

---

## 10. Quality gates

Run before finishing:

```bash
pnpm typecheck:related   # no type errors introduced
pnpm check:react:related # no react-doctor violations
pnpm lint:related        # lint (blocks/** is exempt but app/** and shared code is not)
```

Lint notes:

- `mirror-ui/blocks/**` is lint-exempt per `DESIGN.md §10`.
- `src/app/mirror-ui/**` is NOT exempt — fix lint there.
- `mirror-ui/index.ts` additions are not exempt.
