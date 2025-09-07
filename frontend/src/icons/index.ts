export interface IconProps {
    size: "sm" | "md"  | "lg";
}


export const iconSizeStyles: Record<IconProps['size'], string> = {
    "sm": "size-2",
    "md": "size-5",
    "lg": "size-6"
};
