"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

const POLYGON_SHAPES = [
  {
    first: "polygon(0% 0%, 94% 10%, 40% 46%, 12% 94%)",
    second: "polygon(100% 16%, 81% 96%, 23% 100%, 48% 52%)",
  },
  {
    first: "polygon(15% 0%, 95% 0%, 52% 43%, 0% 75%)",
    second: "polygon(100% 10%, 88% 100%, 5% 90%, 57% 52%)",
  },
  {
    first: "polygon(0% 18%, 80% 0%, 60% 42%, 20% 80%)",
    second: "polygon(91% 8%, 100% 84%, 17% 100%, 69% 51%)",
  },
  {
    first: "polygon(0% 0%, 100% 25%, 50% 45%, 19% 85%)",
    second: "polygon(98% 35%, 71% 100%, 10% 96%, 56% 55%)",
  },
  {
    first: "polygon(20% 0%, 93% 18%, 43% 43%, 0% 90%)",
    second: "polygon(100% 25%, 100% 100%, 10% 96%, 54% 54%)",
  },
  {
    first: "polygon(0% 32%, 70% 0%, 46% 48%, 10% 100%)",
    second: "polygon(83% 0%, 98% 69%, 22% 100%, 58% 53%)",
  },
];

type NotFoundPolygonProps = {
  className?: string;
};

export function NotFoundPolygon({
  className,
}: NotFoundPolygonProps) {
  const [shapeIndex, setShapeIndex] =
    useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setShapeIndex(
        Math.floor(
          Math.random() * POLYGON_SHAPES.length
        )
      );
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const shape = POLYGON_SHAPES[shapeIndex];

  return (
    <span
      className={className}
      aria-hidden="true"
      style={
        {
          "--polygon-first": shape.first,
          "--polygon-second": shape.second,
        } as CSSProperties
      }
    />
  );
}