import type { ReactNode } from "react";

interface RingProgressProps {
	value: number; // 0..100
	size?: number;
	thickness?: number;
	color?: string;
	trackColor?: string;
	label?: ReactNode;
}

export function RingProgress({
	value,
	size = 140,
	thickness = 12,
	color = "var(--accent)",
	trackColor = "var(--bg-elevated)",
	label,
}: RingProgressProps) {
	const clamped = Math.max(0, Math.min(100, value));
	const r = (size - thickness) / 2;
	const c = 2 * Math.PI * r;
	const offset = c - (clamped / 100) * c;
	const center = size / 2;

	return (
		<div
			style={{
				position: "relative",
				width: size,
				height: size,
			}}
		>
			<svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
				<circle
					cx={center}
					cy={center}
					r={r}
					fill="none"
					stroke={trackColor}
					strokeWidth={thickness}
				/>
				<circle
					cx={center}
					cy={center}
					r={r}
					fill="none"
					stroke={color}
					strokeWidth={thickness}
					strokeLinecap="round"
					strokeDasharray={c}
					strokeDashoffset={offset}
					style={{ transition: "stroke-dashoffset 500ms ease" }}
				/>
			</svg>
			{label !== undefined && (
				<div
					style={{
						position: "absolute",
						inset: 0,
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: "center",
						textAlign: "center",
					}}
				>
					{label}
				</div>
			)}
		</div>
	);
}
