import type { ButtonHTMLAttributes, ReactNode } from "react";
import classes from "./Button.module.css";

type Variant =
	| "primary"
	| "subtle"
	| "ghost"
	| "outline"
	| "again"
	| "hard"
	| "good"
	| "easy";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: Variant;
	size?: "sm" | "md" | "lg";
	fullWidth?: boolean;
	leftIcon?: ReactNode;
	children: ReactNode;
}

export function Button({
	variant = "primary",
	size = "md",
	fullWidth = false,
	leftIcon,
	children,
	className = "",
	...rest
}: ButtonProps) {
	return (
		<button
			className={[
				classes.btn,
				classes[variant],
				classes[size],
				fullWidth ? classes.full : "",
				className,
			]
				.filter(Boolean)
				.join(" ")}
			{...rest}
		>
			{leftIcon && <span className={classes.icon}>{leftIcon}</span>}
			{children}
		</button>
	);
}
