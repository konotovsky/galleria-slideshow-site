import type { CircularProgressProps } from "@/types/ui.types";

function CircularProgress({ value }: CircularProgressProps) {
  const center = 50;
  const radius = 50;

  const progress = Math.max(0, Math.min(100, value));

  const angle = (progress / 100) * 360;
  const radians = (angle - 90) * (Math.PI / 180);

  const x = center + radius * Math.cos(radians);
  const y = center + radius * Math.sin(radians);

  const largeArcFlag = angle > 180 ? 1 : 0;

  const pathData = `
    M ${center} ${center}
    L ${center} 0
    A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x} ${y}
    Z
  `;

  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <circle cx="50" cy="50" r="50" className="fill-grey-150" />
        <path d={pathData} className="fill-black" />
      </svg>
    </div>
  );
}

export { CircularProgress };
