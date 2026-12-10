import { RefObject, useEffect } from "react";

interface UseClickOutsideOptions {
  enabled?: boolean;
}

export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onOutsideClick: () => void,
  { enabled = true }: UseClickOutsideOptions = {}
) {
  useEffect(() => {
    if (!enabled) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (
        ref.current &&
        !ref.current.contains(target)
      ) {
        onOutsideClick();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, [ref, onOutsideClick, enabled]);
}