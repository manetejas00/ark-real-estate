"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useT } from "@/components/providers/AppProvider";

/**
 * Mobile bottom sheet. Non-modal (map stays interactive); drag the handle down — or tap it — to dismiss.
 * A close button and Escape provide the keyboard equivalent. Safe-area aware; hidden from md up.
 */
export function BottomSheet({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const startY = useRef<number | null>(null);
  const el = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const t = useT();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  const onDown = (e: React.PointerEvent) => { startY.current = e.clientY; (e.target as Element).setPointerCapture(e.pointerId); };
  const onMove = (e: React.PointerEvent) => {
    if (startY.current === null || !el.current) return;
    const dy = Math.max(0, e.clientY - startY.current);
    el.current.style.transform = `translateY(${dy}px)`;
    el.current.style.transition = "none";
  };
  const onUp = (e: React.PointerEvent) => {
    if (startY.current === null || !el.current) return;
    const dy = e.clientY - startY.current;
    startY.current = null;
    el.current.style.transition = "";
    el.current.style.transform = "";
    if (dy > 80 || Math.abs(dy) < 4) onClose();
  };

  return (
    <div
      ref={el}
      role="dialog"
      aria-label={label}
      aria-hidden={!open}
      inert={!open}
      className={`safe-b fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.4)] transition-transform duration-300 md:hidden ${open ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="relative grid h-7 touch-none place-items-center">
        <div className="grid h-full w-16 cursor-grab place-items-center" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <span className="h-1 w-10 rounded-full bg-line" aria-hidden />
        </div>
        <button ref={close} type="button" className="icon-btn icon-btn-sm absolute end-2 top-0.5" onClick={onClose} aria-label={t.common.close}>
          <X size={16} />
        </button>
      </div>
      <div className="max-h-[58dvh] overflow-auto px-4 pb-4">{children}</div>
    </div>
  );
}
