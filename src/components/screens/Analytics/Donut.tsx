import type { RetentionSegment } from "../../../data/mock";

interface DonutProps {
	segments: RetentionSegment[];
	size?: number;
	thickness?: number;
}

// Inline-SVG donut chart built from stroke-dasharray segments.
export function Donut({ segments, size = 160, thickness = 22 }: DonutProps) {
	const r = (size - thickness) / 2;
	const c = 2 * Math.PI * r;
	const total = segments.reduce((s, seg) => s + seg.value, 0);
	// "retention" = share of non-failing answers (everything but "Again").
	const retained = Math.round(
		(segments
			.filter(s => s.label !== "Again")
			.reduce((s, seg) => s + seg.value, 0) /
			total) *
			100,
	);
	const center = size / 2;

	// Precompute each segment's arc length and starting offset (no mutation
	// during render — keeps the React Compiler lint happy).
	const arcs = segments.reduce<
		{ seg: RetentionSegment; len: number; offset: number }[]
	>((acc, seg) => {
		const len = (seg.value / total) * c;
		const offset = acc.length ? acc[acc.length - 1].offset + acc[acc.length - 1].len : 0;
		acc.push({ seg, len, offset });
		return acc;
	}, []);

	return (
		<svg width={size} height={size} role="img" aria-label="Retention breakdown">
			<g transform={`rotate(-90 ${center} ${center})`}>
				{arcs.map(({ seg, len, offset }) => (
					<circle
						key={seg.label}
						cx={center}
						cy={center}
						r={r}
						fill="none"
						stroke={seg.color}
						strokeWidth={thickness}
						strokeDasharray={`${len} ${c - len}`}
						strokeDashoffset={-offset}
					/>
				))}
			</g>
			<text
				x={center}
				y={center - 4}
				textAnchor="middle"
				fontSize="24"
				fontWeight="700"
				fill="var(--text)"
			>
				{retained}%
			</text>
			<text
				x={center}
				y={center + 16}
				textAnchor="middle"
				fontSize="11"
				fill="var(--text-dim)"
			>
				retention
			</text>
		</svg>
	);
}
