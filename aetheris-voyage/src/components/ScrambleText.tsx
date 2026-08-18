import { useEffect, useRef, useState } from "react";

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

interface ScrambleTextProps {
  text: string;
  isHovered: boolean;
  className?: string;
}

export default function ScrambleText({ text, isHovered, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isHovered) {
      frameRef.current = 0;

      intervalRef.current = setInterval(() => {
        frameRef.current += 1;
        const revealCount = Math.floor(frameRef.current / 4);

        if (revealCount >= text.length) {
          setDisplay(text);
          if (intervalRef.current) clearInterval(intervalRef.current);
          return;
        }

        let next = "";
        for (let i = 0; i < text.length; i++) {
          const char = text[i];
          if (char === " ") {
            next += " ";
          } else if (i < revealCount) {
            next += char;
          } else {
            next += randomChar();
          }
        }
        setDisplay(next);
      }, 25);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setDisplay(text);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, text]);

  return <span className={className}>{display}</span>;
}
