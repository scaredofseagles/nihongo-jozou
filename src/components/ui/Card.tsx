import type { ReactNode } from "react";
import classes from "./Card.module.css";

interface CardProps {
	children: ReactNode;
	className?: string;
	padding?: "sm" | "md" | "lg";
	as?: "div" | "section" | "article";
}

export function Card({
	children,
	className = "",
	padding = "md",
	as: Tag = "div",
}: CardProps) {
	return (
		<Tag
			className={`${classes.card} ${classes[padding]} ${className}`.trim()}
		>
			{children}
		</Tag>
	);
}
