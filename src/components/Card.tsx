import type { CardProps } from "@/types/ui.types";

function Card({ thumbnail, title, artist }: CardProps) {
  return (
    <div className="group relative mb-10 w-full cursor-pointer break-inside-avoid">
      <img className="w-full object-cover" src={thumbnail} alt={title} />
      <div className="absolute inset-0 bg-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute bottom-0 left-0 space-y-1.5 p-8">
        <h2 className="text-2xl leading-[125%] font-bold tracking-[0px] text-white">
          {title}
        </h2>
        <p className="text-[13px] leading-[125%] tracking-[0px] text-white/75">
          {artist}
        </p>
      </div>
    </div>
  );
}

export { Card };
