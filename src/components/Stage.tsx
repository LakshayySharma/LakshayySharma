"use client";
import { useEffect, useRef } from "react";
import { chapters } from "./chapters";

export default function Stage() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let generation = 0;
    function reset() {
      const id = ++generation;
      dispose?.();
      if (!reduce.matches)
        import("./glass")
          .then(({ mount }) => {
            if (id === generation)
              dispose = mount(
                el,
                chapters.map(([key]) => document.getElementById(key)!),
              );
          })
          .catch(() => el.classList.remove("ready"));
    }
    reset();
    reduce.addEventListener("change", reset);
    return () => {
      generation++;
      dispose?.();
      reduce.removeEventListener("change", reset);
    };
  }, []);
  return (
    <div ref={box} id="stage" aria-hidden>
      <canvas />
    </div>
  );
}
