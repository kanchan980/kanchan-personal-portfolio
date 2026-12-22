import { Fragment, type CSSProperties } from "react";
import { cn } from "@/utils/cn";

interface SplitCharsProps {
  text: string;
  gradient?: boolean;
}

/**
 * Renders text as individually animatable characters ([data-char]).
 * Purely visual: give screen readers the plain text alongside it.
 */
export function SplitChars({ text, gradient = false }: SplitCharsProps) {
  const words = text.split(" ");
  let index = 0;

  return (
    <>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="split-word">
            {Array.from(word).map((char, charIndex) => {
              const position = index++;
              return (
                <span
                  key={charIndex}
                  data-char
                  className={cn("inline-block", gradient && "char-gradient")}
                  style={gradient ? ({ "--i": position } as CSSProperties) : undefined}
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
