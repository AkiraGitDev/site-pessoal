"use client";

import { useEffect, useState } from "react";

type Props = { words: string[] };

/** Digita e apaga cada palavra em sequência. Com reduced-motion, mostra a primeira fixa. */
export function Typewriter({ words }: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    // Com reduced-motion, fica parado na primeira palavra (estado inicial).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[index];
    let delay = deleting ? 45 : 90;
    if (!deleting && text === word) delay = 2200;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(
          deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1),
        );
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  // Reserva a largura da palavra mais longa para o layout não pular.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <span className="relative inline-block">
      <span className="sr-only">{words.join(", ")}</span>
      <span className="invisible whitespace-pre" aria-hidden>
        {longest}
      </span>
      <span className="absolute inset-0 whitespace-pre" aria-hidden>
        {text}
        <span className="caret text-accent" aria-hidden>
          _
        </span>
      </span>
    </span>
  );
}
