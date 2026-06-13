import type { ReactNode } from "react";
import classes from "./Tag.module.css";

interface TagProps {
	children: ReactNode;
	color?: string;
	onRemove?: () => void;
}

export function Tag({ children, color, onRemove }: TagProps) {
	return (
		<span
			className={classes.tag}
			style={
				color
					? { color, background: "transparent", borderColor: color }
					: undefined
			}
		>
			{children}
			{onRemove && (
				<button
					type="button"
					className={classes.remove}
					onClick={onRemove}
					aria-label="Remove tag"
				>
					×
				</button>
			)}
		</span>
	);
}
