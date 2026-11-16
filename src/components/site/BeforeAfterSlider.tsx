import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type BeforeAfterSliderProps = {
  beforeImage: string;
  afterImage: string;
  projectName: string;
};

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  projectName,
}: BeforeAfterSliderProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  function updatePosition(clientX: number) {
    const stage = stageRef.current;
    if (!stage) return;

    const bounds = stage.getBoundingClientRect();
    setPosition(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100)));
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      updatePosition(event.clientX);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        setPosition((current) => Math.max(0, current - 1));
        break;
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        setPosition((current) => Math.min(100, current + 1));
        break;
      case "PageDown":
        event.preventDefault();
        setPosition((current) => Math.max(0, current - 10));
        break;
      case "PageUp":
        event.preventDefault();
        setPosition((current) => Math.min(100, current + 10));
        break;
      case "Home":
        event.preventDefault();
        setPosition(0);
        break;
      case "End":
        event.preventDefault();
        setPosition(100);
        break;
    }
  }

  return (
    <div
      ref={stageRef}
      className="relative aspect-[9/10] w-full overflow-hidden rounded-[1.75rem] bg-ink shadow-soft sm:rounded-[2rem]"
    >
      <img
        src={beforeImage}
        alt={`${projectName} before its exterior transformation`}
        width={900}
        height={1000}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 h-full w-full select-none object-cover"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <img
          src={afterImage}
          alt={`${projectName} after its exterior transformation`}
          width={900}
          height={1000}
          loading="lazy"
          draggable={false}
          className="h-full w-full select-none object-cover"
        />
      </div>

      <span className="absolute bottom-4 left-4 rounded-full bg-ink/75 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-foreground backdrop-blur sm:bottom-5 sm:left-5">
        Before
      </span>
      <span className="absolute bottom-4 right-4 rounded-full bg-ink/75 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-foreground backdrop-blur sm:bottom-5 sm:right-5">
        After
      </span>

      <button
        type="button"
        role="slider"
        aria-label={`${projectName} before and after comparison`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`Divider at ${Math.round(position)}% from the left`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 z-10 w-12 -translate-x-1/2 cursor-ew-resize touch-none bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bronze"
        style={{ left: `${position}%` }}
      >
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]" />
        <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-linen text-ink shadow-lg transition-transform duration-300 hover:scale-105">
          <span className="flex items-center gap-0.5">
            <ChevronLeft className="size-4" aria-hidden="true" />
            <ChevronRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </button>
    </div>
  );
}
