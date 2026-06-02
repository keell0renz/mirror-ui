import * as React from "react";

/**
 * Minimal `next/link` stand-in for the plain-Vite demo (no Next runtime).
 * Renders a normal anchor and drops Next-only props. Aliased in vite.config.ts.
 */
type LinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  href: string | { pathname?: string };
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
  passHref?: boolean;
  locale?: string | false;
};

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch, replace, scroll, shallow, passHref, locale, ...rest },
  ref,
) {
  const resolved = typeof href === "string" ? href : (href?.pathname ?? "#");
  return <a ref={ref} href={resolved} {...rest} />;
});

export default Link;
