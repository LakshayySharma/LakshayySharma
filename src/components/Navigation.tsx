"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X, Download, RotateCcw } from "lucide-react";
import { chapters, resume } from "./chapters";

export default function Navigation() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const menu = dialog.current!;
    const cursor = document.querySelector<HTMLElement>(".cursor")!;
    const fine = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let last: HTMLElement | null = null;
    function reset() {
      last?.style.removeProperty("--mx");
      last?.style.removeProperty("--my");
      last = null;
      cursor.style.opacity = "";
    }
    function follow(e: PointerEvent) {
      if (!fine.matches) {
        reset();
        return;
      }
      const target =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>(".button,.talk")
          : null;
      if (last !== target) reset();
      cursor.style.transform =
        "translate(" + e.clientX + "px," + e.clientY + "px)";
      cursor.style.opacity = "1";
      if (target) {
        last = target;
        const rect = target.getBoundingClientRect();
        target.style.setProperty(
          "--mx",
          (e.clientX - rect.left - rect.width / 2) * 0.09 + "px",
        );
        target.style.setProperty(
          "--my",
          (e.clientY - rect.top - rect.height / 2) * 0.14 + "px",
        );
      }
    }
    document.addEventListener("pointermove", follow);
    document.addEventListener("pointerleave", reset);
    function keyboard(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (menu.open) menu.close();
        else menu.showModal();
      }
    }
    function focusChapter() {
      const el = document.getElementById(location.hash.slice(1));
      if (!el) return;
      const target = el.querySelector<HTMLElement>("h1,h2") || el;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", keyboard);
    window.addEventListener("hashchange", focusChapter);
    return () => {
      document.removeEventListener("pointermove", follow);
      document.removeEventListener("pointerleave", reset);
      document.removeEventListener("keydown", keyboard);
      window.removeEventListener("hashchange", focusChapter);
    };
  }, []);
  return (
    <>
      <span className="cursor" aria-hidden />
      <header>
        <a href="#hero" aria-label="Lakshay Sharma home" className="brand">
          LS<span>.</span>
        </a>
        <nav>
          <a href="#projects">Work</a>
          <a href="#laxmock">LaxMock</a>
          <a href="#profile">About</a>
        </nav>
        <a className="talk" href="#contact">
          Let’s talk <ArrowUpRight />
        </a>
        <button
          aria-label="Open chapter menu"
          aria-keyshortcuts="Control+k Meta+k"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu />
        </button>
      </header>
      <dialog
        ref={dialog}
        aria-label="Chapters"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <button
            aria-label="Close menu"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <div className="label">Chapters</div>
          {chapters.map(([id, title], i) => (
            <a key={id} href={"#" + id} onClick={() => dialog.current?.close()}>
              <small>0{i + 1}</small>
              {title}
            </a>
          ))}
          <a href={resume} download>
            <Download size={16} />
            Résumé
          </a>
        </div>
      </dialog>
    </>
  );
}

export function Interview() {
  const [step, set] = useState(0);
  const reduce = useReducedMotion();
  const script = [
    "How would you keep an app responsive while comparing two large files?",
    "I’d move the comparison into a background worker.",
    "How would you report progress without overwhelming the main thread?",
  ];
  return (
    <>
      <div aria-live="polite">
        {script.slice(0, step + 1).map((line, i) => (
          <motion.p
            key={i}
            initial={i && !reduce ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
          >
            <small>{i === 1 ? "Candidate · Transcript" : "Interviewer"}</small>
            {line}
          </motion.p>
        ))}
      </div>
      <button onClick={() => set((step + 1) % 3)}>
        {["Show answer", "See follow-up", "Replay"][step]}{" "}
        {step === 2 ? <RotateCcw /> : <ArrowUpRight />}
      </button>
    </>
  );
}
