import { useEffect, useRef, useState } from "react";

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

interface ScrambleInProps {
  text: string;
  delay: number;
  triggered: boolean;
}

export default function ScrambleIn({ text, delay, triggered }: ScrambleInProps) {
  const [display, setDisplay] = useState("");
  const [started, setStarted] = useState(false);
  const cursorRef = useRef(0);

  useEffect(() => {
    if (!triggered) return;

    const timeout = setTimeout(() => {
      setStarted(true);
      cursorRef.current = 0;

      const interval = setInterval(() => {
        cursorRef.current += 0.5;
        const revealCount = Math.floor(cursorRef.current);

        if (revealCount >= text.length) {
          setDisplay(text);
          clearInterval(interval);
          return;
        }

        let next = "";
        for (let i = 0; i < text.length; i++) {
          const char = text[i];
          if (char === " ") {
            next += " ";
          } else if (i < revealCount) {
            next += char;
          } else if (i < revealCount + 3) {
            next += randomChar();
          } else {
            next += "";
          }
        }
        setDisplay(next);
      }, 25);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggered, delay, text]);

  if (!started) {
    return <span dangerouslySetInnerHTML={{ __html: "&nbsp;" }} />;
  }

  return <span>{display}</span>;
}
