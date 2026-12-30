import { useRef, useState } from 'react';

interface VirtualJoystickProps {
  onChange: (x: number, y: number) => void;
}

const MAX_RADIUS = 44;

export function VirtualJoystick({ onChange }: VirtualJoystickProps) {
  const baseRef = useRef<HTMLDivElement | null>(null);
  const activePointerId = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const updateFromClient = (clientX: number, clientY: number) => {
    const el = baseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(MAX_RADIUS, dist);
    const nx = dist > 0.001 ? dx / dist : 0;
    const ny = dist > 0.001 ? dy / dist : 0;
    const kx = nx * clamped;
    const ky = ny * clamped;
    setKnob({ x: kx, y: ky });
    onChange(kx / MAX_RADIUS, ky / MAX_RADIUS);
  };

  const reset = () => {
    activePointerId.current = null;
    setActive(false);
    setKnob({ x: 0, y: 0 });
    onChange(0, 0);
  };

  return (
    <div
      ref={baseRef}
      onPointerDown={(e) => {
        e.stopPropagation();
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        activePointerId.current = e.pointerId;
        setActive(true);
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (activePointerId.current !== e.pointerId) return;
        e.stopPropagation();
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (activePointerId.current !== e.pointerId) return;
        e.stopPropagation();
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        reset();
      }}
      onPointerCancel={(e) => {
        if (activePointerId.current !== e.pointerId) return;
        e.stopPropagation();
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        reset();
      }}
      className="relative w-[112px] h-[112px] lg:w-[132px] lg:h-[132px] rounded-full border border-white/25 touch-none flex items-center justify-center shadow-lg"
      style={{
        backgroundColor: active ? 'rgba(14, 18, 24, 0.72)' : 'rgba(14, 18, 24, 0.48)',
      }}
      aria-label="Movement joystick"
    >
      {/* Directional guide ticks */}
      <div className="absolute top-2 w-1 h-2 rounded bg-white/30 pointer-events-none" />
      <div className="absolute bottom-2 w-1 h-2 rounded bg-white/30 pointer-events-none" />
      <div className="absolute left-2 h-1 w-2 rounded bg-white/30 pointer-events-none" />
      <div className="absolute right-2 h-1 w-2 rounded bg-white/30 pointer-events-none" />

      {/* Thumb knob */}
      <div
        className="w-11 h-11 lg:w-13 lg:h-13 rounded-full border-2 border-amber-300/80 shadow-lg pointer-events-none"
        style={{
          backgroundColor: active ? 'rgba(224, 174, 72, 0.92)' : 'rgba(242, 237, 228, 0.78)',
          transform: `translate(${knob.x}px, ${knob.y}px)`,
          transition: active ? 'none' : 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
    </div>
  );
}
