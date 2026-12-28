import { cn } from "cn";
import { Children, useRef, type ReactNode } from "react";

export function TransparentBorderWrapper({ children, className }: { children: ReactNode, className?: string }) {
  const borderRefChildren = useRef<(HTMLDivElement | null)[]>([])
  const rafId = useRef<number | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mousePos.current.x = e.clientX;
    mousePos.current.y = e.clientY;

    if (rafId.current !== null) return;

    rafId.current = requestAnimationFrame(() => {
      const { x, y } = mousePos.current;

      borderRefChildren.current.forEach((el) => {
        if (!el) return;
        const { left, top } = el.getBoundingClientRect();
        el.style.setProperty("--mouse-x", `${x - left}px`);
        el.style.setProperty("--mouse-y", `${y - top}px`);
      });

      rafId.current = null;
    });
  };

  const handleMouseLeave = () => {
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  };
  return (
    <div className={cn("overflow-hidden group", className)}
      onMouseMoveCapture={(e) => {
        borderRefChildren.current.forEach((el) => {
          if (!el) return;
          handleMouseMove(e);
        })
      }}
      onMouseLeave={handleMouseLeave}
    >
      {Children.toArray(children).map((ch, idx) => {
        return <div key={idx} className="relative rounded-md">
          <div
            ref={(el) => {
              borderRefChildren.current[idx] = el;
            }}
            className="
      pointer-events-none absolute inset-0 z-10 rounded-md p-px
      bg-radial-[75px_circle_at_var(--mouse-x)_var(--mouse-y)]
      from-orange-500 to-transparent group-hover:opacity-100 opacity-0
    "
            style={{
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
            }}
          />
          {ch}
        </div>

      })}
    </div>
  )
}