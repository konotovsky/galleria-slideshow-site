import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CarouselButtonProps } from "@/types/ui.types";

import iconBackBtn from "@/assets/shared/icon-back-button.svg";
import iconNextBtn from "@/assets/shared/icon-next-button.svg";

function CarouselButton({
  className,
  direction,
  disabled,
  onClick,
}: CarouselButtonProps) {
  return (
    <Button
      className={cn(
        "h-4 w-4 cursor-pointer hover:bg-transparent md:h-6 md:w-6",
        className,
      )}
      variant="ghost"
      size="icon"
      disabled={disabled}
      onClick={onClick}
    >
      <img
        src={direction === "left" ? iconBackBtn : iconNextBtn}
        alt={direction === "left" ? "Previous" : "Next"}
      />
    </Button>
  );
}

export { CarouselButton };
