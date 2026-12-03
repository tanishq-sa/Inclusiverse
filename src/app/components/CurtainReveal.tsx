import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import confetti from "canvas-confetti";
import "./CurtainReveal.css";

const DRAW_DURATION_MS = 3200;
const CONFETTI_LEAD_MS = 290;
const CURTAIN_STYLE = { "--curtain-duration": `${DRAW_DURATION_MS}ms` } as CSSProperties;

function celebrateReveal() {
  const velocity = Math.min(76, Math.max(35, window.innerWidth / 25));

  function fireWave(particleCount: number, angle: number, speed: number) {
    const burst = {
      particleCount,
      spread: 66,
      startVelocity: velocity * speed,
      ticks: 220,
      scalar: 1.35,
      colors: ["#ed3c65", "#f5a623", "#8045d6", "#1581cb", "#0a9c77"],
      disableForReducedMotion: true,
    };

    confetti({ ...burst, angle, origin: { x: 0.06, y: 0.74 } });
    confetti({ ...burst, angle: 180 - angle, origin: { x: 0.94, y: 0.74 } });
  }

  fireWave(150, 55, 1);
  const secondWave = window.setTimeout(() => fireWave(100, 65, 0.88), 400);
  const thirdWave = window.setTimeout(() => fireWave(75, 50, 0.74), 850);

  return () => {
    window.clearTimeout(secondWave);
    window.clearTimeout(thirdWave);
    confetti.reset();
  };
}

export function CurtainReveal({ onReveal }: Readonly<{ onReveal: () => void }>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelCelebration = useRef<(() => void) | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const finishReveal = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;

    // Let the remaining waves play over the homepage after a completed reveal.
    cancelCelebration.current = null;
    dialog.close();
    onReveal();
  }, [onReveal]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => {
      cancelCelebration.current?.();
      dialog?.close();
    };
  }, []);

  useEffect(() => {
    if (!isOpening) return;

    const celebration = window.setTimeout(() => {
      if (dialogRef.current?.open) cancelCelebration.current = celebrateReveal();
    }, DRAW_DURATION_MS - CONFETTI_LEAD_MS);
    const fallback = window.setTimeout(finishReveal, DRAW_DURATION_MS + 150);

    return () => {
      window.clearTimeout(celebration);
      window.clearTimeout(fallback);
    };
  }, [isOpening, finishReveal]);

  function startReveal() {
    if (isOpening) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishReveal();
    } else {
      setIsOpening(true);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="curtain-reveal"
      aria-labelledby="curtain-reveal-button"
      data-opening={isOpening}
      style={CURTAIN_STYLE}
      onCancel={(event) => {
        event.preventDefault();
        cancelCelebration.current?.();
        finishReveal();
      }}
      onKeyDown={(event) => {
        // The reveal button is the dialog's only focusable control.
        if (event.key === "Tab") event.preventDefault();
      }}
    >
      <div className="curtain-reveal__panel curtain-reveal__panel--left" aria-hidden="true">
        <div className="curtain-reveal__fabric" />
      </div>
      <div className="curtain-reveal__panel curtain-reveal__panel--right" aria-hidden="true">
        <div
          className="curtain-reveal__fabric"
          onAnimationEnd={(event) => {
            if (event.animationName === "curtain-draw") finishReveal();
          }}
        />
      </div>
      <button
        id="curtain-reveal-button"
        type="button"
        className="curtain-reveal__button font-body"
        aria-disabled={isOpening}
        onClick={startReveal}
      >
        Reveal Website
      </button>
    </dialog>
  );
}
