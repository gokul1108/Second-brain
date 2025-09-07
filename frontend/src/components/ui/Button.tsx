import type { ReactElement } from "react";

type Variant = "default" | "primary" | "secondary";
type Size = "sm" | "md" | "lg";
export interface ButtonProps {
  className?: string;
  variant: Variant;
  size: Size;
  text: string;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
  onClick: () => void;
}

const variantStyles: Record<Variant, string> = {
  default: "bg-purple-700 text-white",
  primary: "bg-purple-700 text-white",
  secondary: "bg-purple-100 text-purple-600",
};
const defaultStyles = "rounded-md text-center flex justify-center items-center";
const sizeStyles: Record<Size, string> = {
  sm: "px-2 py-1 text-sm",
  md: "px-4 py-2 text-md",
  lg: "px-6 py-3 text-lg",
};

export const Button = (props: ButtonProps) => {
  return (
    <button
      className={`${variantStyles[props.variant]} ${defaultStyles} ${
        sizeStyles[props.size]
      }${props.className ? ` ${props.className}` : ""} gap-x-2 `}
    >
      {props.startIcon && <span className="flex-shrink-0">{props.startIcon}</span>}
      {props.text && <span>{props.text}</span>}
      {props.endIcon && <span className="flex-shrink-0">{props.endIcon}</span>}
    </button>
  );
};
