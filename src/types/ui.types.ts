export interface LogoProps extends React.ComponentProps<"div"> {
  className?: string;
  src: string;
  alt?: string;
}

export interface ImageDisplayCardProps {
  image: string;
}

export interface CarouselButtonProps {
  className?: string;
  direction: "left" | "right";
  disabled?: boolean;
  onClick?: () => void;
}

export interface CardProps {
  thumbnail: string;
  title: string;
  artist: string;
}

export interface CircularProgressProps {
  value: number;
}
