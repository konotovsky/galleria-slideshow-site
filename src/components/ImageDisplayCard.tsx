import { Button } from "@/components/ui/button";
import type { ImageDisplayCardProps } from "@/types/ui.types";
import { useGalleria } from "@/stores/galleriaStore";
import { useEffect } from "react";

function ImageDisplayCard({ image }: ImageDisplayCardProps) {
  const setIsFullOpen = useGalleria((state) => state.setIsFullOpen);

  useEffect(() => {
    document.body.classList.add("overflow-hidden");

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-6">
      <div className="flex flex-col items-end gap-7.5">
        <Button
          onClick={() => setIsFullOpen(false)}
          variant="ghost"
          className="cursor-pointer p-0 text-sm leading-[200%] font-bold tracking-[-0.25px] text-white uppercase hover:bg-transparent hover:text-white/25 active:translate-none"
        >
          Close
        </Button>
        <img src={image} />
      </div>
    </div>
  );
}

export { ImageDisplayCard };
