import type { LogoProps } from "@/types/ui.types";

function Logo({ className, src, alt = "Logo", ...props }: LogoProps) {
  return (
    <div className={className} {...props}>
      <img src={src} alt={alt} className="h-full w-auto object-contain" />
    </div>
  );
}

export { Logo };
