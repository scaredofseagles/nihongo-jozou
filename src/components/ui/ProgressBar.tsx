import classes from "./ProgressBar.module.css";

interface ProgressBarProps {
	value: number; // 0..100
	color?: string;
	height?: number;
}

export function ProgressBar({
	value,
	color = "var(--accent)",
	height = 8,
}: ProgressBarProps) {
	const clamped = Math.max(0, Math.min(100, value));
	return (
		<div className={classes.track} style={{ height }}>
			<div
				className={classes.fill}
				style={{ width: `${clamped}%`, background: color }}
			/>
		</div>
	);
}
