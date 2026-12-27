"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

// Our own pictures come in ready-made sizes, <name>-384.webp to <name>-1920.webp, cut from the originals by
// scripts/webp-images.mjs (same list there). Above that the full-size <name>.webp is used.
const WIDTHS = [384, 640, 750, 828, 1200, 1920];
const readySize = ({ src, width }: { src: string; width: number }) => {
  const size = WIDTHS.find((w) => w >= width);
  return encodeURI(size ? src.replace(/\.webp$/, `-${size}.webp`) : src);
};

// Retry the original asset if a size is missing, then use a bundled photograph.
export default function SiteImage(props: ImageProps) {
  return <RecoverableImage key={typeof props.src === "string" ? props.src : JSON.stringify(props.src)} {...props} />;
}

function RecoverableImage({ src, alt, onError, unoptimized, ...props }: ImageProps) {
  const [failures, setFailures] = useState(0);
  return (
    <Image
      {...props}
      src={failures < 2 ? src : "/images/home/agency-collaboration.webp"}
      alt={failures < 2 ? alt : "Agency team collaborating on a marketing project"}
      loader={typeof src === "string" && /^\/images\/.+\.webp$/.test(src) ? readySize : undefined}
      unoptimized={unoptimized || failures > 0}
      onError={(event) => {
        if (failures < 2) setFailures(failures + 1);
        onError?.(event);
      }}
    />
  );
}
