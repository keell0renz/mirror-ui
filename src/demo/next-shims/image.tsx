import * as React from "react";

/**
 * Minimal `next/image` stand-in for the plain-Vite demo (no Next runtime).
 * Renders a normal <img>, supports the `fill` layout, drops Next-only props.
 * Aliased in vite.config.ts.
 */
type ImageProps = Omit<React.ComponentProps<"img">, "src"> & {
  src: string | { src: string };
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  loader?: unknown;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
  unoptimized?: boolean;
  sizes?: string;
};

const Image = React.forwardRef<HTMLImageElement, ImageProps>(function Image(
  { src, fill, priority, quality, loader, placeholder, blurDataURL, unoptimized, style, ...rest },
  ref,
) {
  const resolved = typeof src === "string" ? src : src?.src;
  const fillStyle: React.CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }
    : undefined;
  return <img ref={ref} src={resolved} style={{ ...fillStyle, ...style }} {...rest} />;
});

export default Image;
